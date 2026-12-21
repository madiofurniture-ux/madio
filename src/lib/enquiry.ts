// Sends a website enquiry to the MADIO enquiry sheet (Google Apps Script web
// app, VITE_GOOGLE_SHEETS_API_URL) — the same destination the contact and
// Doors & Windows forms already use, and with the same field names
// (name, email, subject, interestedIn, message), so new forms land in the
// same sheet columns. Extra details are appended to the message text and also
// sent as their own fields.
//
// Each enquiry is also copied to the MADIO CRM (VITE_CRM_ENQUIRY_URL, the
// private address from CRM → Business Settings → Website enquiries), where it
// becomes a lead. The sheet stays as a backup; either one receiving it counts.
//
// Honest by design: when the sheet URL isn't configured in this build, or the
// request fails, the caller gets "unavailable" and shows the visitor a
// WhatsApp / email fallback with the enquiry already written out. A form
// never claims an enquiry was received when it wasn't sent anywhere.

import { trackEnquiry } from "./analytics";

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

/** Plain-text version of the enquiry, used in the sheet and in WhatsApp/email fallbacks. */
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

function crmUrl(): string | null {
  const url = import.meta.env.VITE_CRM_ENQUIRY_URL as string | undefined;
  return url && url.startsWith("https://") ? url : null;
}

/** True when this build has somewhere to send enquiries (the sheet, the CRM or both). */
export function enquiryConfigured(): boolean {
  return Boolean(sheetUrl() || crmUrl());
}

/**
 * Posts the fields to the enquiry sheet and the CRM at once. "sent" when at
 * least one of them took it. no-cors + url-encoded body: the reliable way to
 * post from the browser to an Apps Script web app or another site.
 */
export async function deliverEnquiry(fields: Record<string, string>): Promise<EnquiryResult> {
  const urls = [sheetUrl(), crmUrl()].filter((u): u is string => Boolean(u));
  if (urls.length === 0) {
    trackEnquiry(fields.source ?? "", false);
    return "unavailable";
  }
  const body = new URLSearchParams({
    page: typeof window !== "undefined" ? window.location.href : "",
    ...fields,
  }).toString();
  const results = await Promise.allSettled(
    urls.map((url) =>
      fetch(url, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
      }),
    ),
  );
  const result: EnquiryResult = results.some((r) => r.status === "fulfilled") ? "sent" : "unavailable";
  trackEnquiry(fields.source ?? "", result === "sent");
  return result;
}

export async function sendEnquiry(e: Enquiry): Promise<EnquiryResult> {
  const fields: Record<string, string> = {
    name: e.name,
    email: e.email ?? "",
    phone: e.phone ?? "",
    subject: e.subject,
    interestedIn: e.interestedIn,
    message: enquiryText(e),
    source: e.source,
  };
  for (const [k, v] of e.details) fields[k] = v;
  return deliverEnquiry(fields);
}
