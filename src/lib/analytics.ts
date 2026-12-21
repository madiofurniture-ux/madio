// Visitor and lead counting for madio.io.
//
// - Loads Google Analytics 4 with MADIO's own measurement ID (GA4_ID below,
//   or VITE_GA4_ID on the host). Page views and visitors are counted by GA4;
//   its enhanced measurement also counts the page changes this single-page
//   app makes after the first load. A Google Tag Manager container can be
//   used instead with VITE_GTM_ID. With neither set, nothing is loaded.
//   madio.in is a separate site with its own tags; it is not counted here.
// - Sends named events so the team can count, in Google Analytics, how many
//   people booked a visit, sent an enquiry, tapped WhatsApp or Call, asked for
//   directions or downloaded the brochure.
//
// Event names match the ones the Doors & Windows ads landing page
// (src/pages/DWAdLanding.tsx) already sends, and that page is left to send
// its own, so nothing is counted twice.

/** MADIO's GA4 measurement ID (starts with "G-"). Empty until it is set. */
const GA4_ID = "";

type TagWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export function ga4Id(): string | null {
  const id = ((import.meta.env.VITE_GA4_ID as string | undefined)?.trim() || GA4_ID).toUpperCase();
  return /^G-[A-Z0-9]+$/.test(id) ? id : null;
}

export function gtmId(): string | null {
  const id = (import.meta.env.VITE_GTM_ID as string | undefined)?.trim().toUpperCase() ?? "";
  return /^GTM-[A-Z0-9]+$/.test(id) ? id : null;
}

/** Sends one event to GA4 (or the Tag Manager dataLayer). A no-op during prerender. */
export function track(event: string, params: Record<string, string> = {}): void {
  if (typeof window === "undefined") return;
  const w = window as TagWindow;
  const data = { page_path: window.location.pathname, ...params };
  if (w.gtag) w.gtag("event", event, data);
  else {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ event, ...data });
  }
}

/** True on pages that send their own events (the ads landing page). */
const selfTracked = (): boolean => typeof window !== "undefined" && window.location.pathname.startsWith("/lp/");

/** Called once per enquiry form result, from src/lib/enquiry.ts. */
export function trackEnquiry(source: string, delivered: boolean): void {
  if (selfTracked()) return;
  const form = source || "website";
  track("generate_lead", { form, delivered: delivered ? "yes" : "fallback" });
  if (form === "visit") track("visit_booked", { delivered: delivered ? "yes" : "fallback" });
}

function linkEvent(href: string): [string, Record<string, string>] | null {
  const h = href.toLowerCase();
  if (h.startsWith("https://wa.me/") || h.includes("api.whatsapp.com")) return ["whatsapp_click", {}];
  if (h.startsWith("tel:")) return ["phone_click", { number: href.slice(4) }];
  if (h.startsWith("mailto:")) return ["email_click", {}];
  if (h.includes("google.com/maps") || h.includes("maps.google.") || h.includes("maps.app.goo.gl"))
    return ["directions_click", {}];
  if (h.endsWith(".pdf") || h.includes(".pdf?")) return ["brochure_download", { file: href.split("/").pop() || href }];
  return null;
}

let started = false;

/** Loads the tag container and starts counting link taps. Runs once, in the browser only. */
export function initAnalytics(): void {
  if (started || typeof window === "undefined" || typeof document === "undefined") return;
  started = true;

  const w = window as TagWindow;
  const ga = ga4Id();
  const gtm = gtmId();
  if (ga) {
    w.dataLayer = w.dataLayer || [];
    // Same as Google's snippet: gtag queues its arguments on the dataLayer.
    w.gtag = function gtag() {
      // eslint-disable-next-line prefer-rest-params
      w.dataLayer!.push(arguments);
    };
    w.gtag("js", new Date());
    w.gtag("config", ga);
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`;
    document.head.appendChild(s);
  } else if (gtm) {
    w.dataLayer = w.dataLayer || [];
    w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
    const s = document.createElement("script");
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${gtm}`;
    document.head.appendChild(s);
  }

  // One listener for every WhatsApp, call, email, directions and brochure link
  // on the site, so new pages are counted without extra code.
  document.addEventListener(
    "click",
    (e) => {
      if (selfTracked()) return;
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a) return;
      const found = linkEvent(a.getAttribute("href") || "");
      if (!found) return;
      const [event, params] = found;
      const label = (a.getAttribute("aria-label") || a.textContent || "").trim().replace(/\s+/g, " ").slice(0, 80);
      track(event, { ...params, link_text: label });
    },
    { capture: true },
  );
}
