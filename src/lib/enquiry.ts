// Sends a website enquiry to the MADIO CRM, where it becomes a lead with Source
// "Website" (or a note on that customer's open lead).
//
// The form posts to this site's own /api/enquiry.php, which passes it on. The
// CRM's enquiry address holds a private key, so it stays on the server
// (CRM_ENQUIRY_URL in Hostinger's environment variables) and never reaches the
// browser. That file also reads the CRM's answer.
//
// Honest by design: "sent" means the CRM said it took the enquiry. Anything
// else (not set up in this build, a number the CRM can't take, a time-out) is
// "unavailable", and the caller shows the visitor a WhatsApp / email fallback
// with the enquiry already written out.
//
// If VITE_GOOGLE_SHEETS_API_URL is set, the enquiry sheet gets a copy too. Its
// answer can't be read from a browser, so it never counts as "sent".

export type EnquiryResult = "sent" | "unavailable";

export interface Enquiry {
  name: string;
  email?: string;
  phone?: string;
  subject: string;
  interestedIn: string;
  /** Labelled details, in display order, e.g. [["Firm", "Studio X"]]. */
  details: [label: string, value: string][];
  message?: string;
  /** Where on the site the enquiry came from, e.g. "architects". */
  source: string;
}

const ENDPOINT = "/api/enquiry.php";
const TIMEOUT_MS = 20_000;

/** "visit" for a request to come to the Experience Center, so the CRM can count visits apart from enquiries. */
export function leadType(e: Pick<Enquiry, "source" | "details">): "visit" | "enquiry" {
  const asksToVisit = e.details.some(([, value]) => value === "Showroom visit");
  return e.source === "visit" || asksToVisit ? "visit" : "enquiry";
}

/** Plain-text version of the enquiry, used in the WhatsApp/email fallbacks. */
export function enquiryText(e: Enquiry): string {
  const lines = [
    `${e.subject}`,
    `Name: ${e.name}`,
    ...(e.phone ? [`Phone: ${e.phone}`] : []),
    ...(e.email ? [`Email: ${e.email}`] : []),
    `Interested in: ${e.interestedIn}`,
    ...e.details.filter(([, v]) => v.trim() !== "").map(([k, v]) => `${k}: ${v}`),
  ];
  if (e.message?.trim()) lines.push("", e.message.trim());
  return lines.join("\n");
}

function sheetUrl(): string | null {
  const url = import.meta.env.VITE_GOOGLE_SHEETS_API_URL as string | undefined;
  if (!url || url.includes("YOUR_COPIED_APPS_SCRIPT_URL_HERE")) return null;
  return url;
}

function copyToSheet(fields: Record<string, string>): void {
  const url = sheetUrl();
  if (!url) return;
  void fetch(url, {
    method: "POST",
    mode: "no-cors",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString(),
  }).catch(() => undefined);
}

/** Posts the fields to the CRM. "sent" only when the CRM confirmed it took them. */
export async function deliverEnquiry(fields: Record<string, string>): Promise<EnquiryResult> {
  const body = {
    page: typeof window !== "undefined" ? window.location.href : "",
    lead_type: "enquiry",
    ...fields,
  };
  copyToSheet(body);
  try {
    const response = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) return "unavailable";
    const answer = (await response.json()) as { ok?: unknown };
    return answer.ok === true ? "sent" : "unavailable";
  } catch {
    return "unavailable";
  }
}

export async function sendEnquiry(e: Enquiry): Promise<EnquiryResult> {
  const fields: Record<string, string> = {
    name: e.name,
    email: e.email ?? "",
    phone: e.phone ?? "",
    subject: e.subject,
    interestedIn: e.interestedIn,
    message: e.message?.trim() ?? "",
    source: e.source,
    lead_type: leadType(e),
  };
  for (const [k, v] of e.details) fields[k] = v;
  return deliverEnquiry(fields);
}
