<?php
// Takes an enquiry from the site's own forms (src/lib/enquiry.ts) and passes it to the MADIO CRM as a lead.
//
// Why a file on the server and not a call from the browser: the CRM's enquiry address holds a private key, so it
// must not be in the page's code; and here we can read the CRM's answer, so the visitor is told "sent" only when
// the CRM really took the enquiry.
//
// The address comes from the CRM_ENQUIRY_URL environment variable of the build (Hostinger -> Environment
// variables). scripts/prerender.ts writes it to crm-config.php beside this file. Never commit it.
//
// Answers JSON: {"ok":true}, or {"ok":false,"reason":...} with a non-200 status. The form then shows the visitor
// their enquiry ready to send on WhatsApp or by email.
declare(strict_types=1);

const MAX_BODY = 65536;
const MAX_FIELDS = 40;
const MAX_VALUE = 4000;

function answer(int $status, array $body): void
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    echo json_encode($body);
    exit;
}

function crm_address(): string
{
    $file = __DIR__ . '/crm-config.php';
    $url = is_file($file) ? include $file : getenv('CRM_ENQUIRY_URL');
    return is_string($url) && str_starts_with($url, 'https://') ? $url : '';
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    answer(405, ['ok' => false, 'reason' => 'method']);
}

// Only this site's own pages. Browsers send Origin on every POST made by a script.
$origin = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$host = explode(':', $_SERVER['HTTP_HOST'] ?? '')[0];
if (!$origin || strcasecmp($origin, $host) !== 0) {
    answer(403, ['ok' => false, 'reason' => 'origin']);
}

$raw = file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
if ($raw === false || strlen($raw) > MAX_BODY) {
    answer(413, ['ok' => false, 'reason' => 'size']);
}
$posted = json_decode($raw, true);
if (!is_array($posted)) {
    answer(400, ['ok' => false, 'reason' => 'format']);
}

$fields = [];
foreach (array_slice($posted, 0, MAX_FIELDS, true) as $key => $value) {
    if (is_scalar($value) && trim((string) $value) !== '') {
        $fields[mb_substr((string) $key, 0, 60)] = mb_substr(trim((string) $value), 0, MAX_VALUE);
    }
}
if (empty($fields['name']) || empty($fields['phone'])) {
    answer(400, ['ok' => false, 'reason' => 'missing']);
}

$url = crm_address();
if ($url === '') {
    error_log('enquiry: CRM_ENQUIRY_URL is not set for this build');
    answer(503, ['ok' => false, 'reason' => 'not_configured']);
}

$ch = curl_init($url);
curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($fields, JSON_UNESCAPED_UNICODE | JSON_INVALID_UTF8_SUBSTITUTE),
    CURLOPT_HTTPHEADER => [
        'Content-Type: application/json',
        'Accept: application/json',
        // The CRM limits enquiries per visitor; without this every visitor would look like one address.
        'X-Forwarded-For: ' . ($_SERVER['REMOTE_ADDR'] ?? ''),
    ],
    CURLOPT_PROTOCOLS => CURLPROTO_HTTPS,
    CURLOPT_FOLLOWLOCATION => false,
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_CONNECTTIMEOUT => 5,
    CURLOPT_TIMEOUT => 12,
]);
$reply = curl_exec($ch);
$status = (int) curl_getinfo($ch, CURLINFO_RESPONSE_CODE);
$error = curl_errno($ch);

$result = is_string($reply) ? json_decode($reply, true) : null;
if ($status === 200 && is_array($result) && ($result['ok'] ?? false) === true) {
    answer(200, ['ok' => true]);
}
// The status only: never the address, the key or the visitor's details.
error_log("enquiry: the CRM did not take it (status $status, curl $error)");
answer(502, ['ok' => false, 'reason' => $status >= 400 && $status < 500 ? 'rejected' : 'unreachable']);
