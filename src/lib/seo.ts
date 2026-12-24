// Site-wide SEO constants and the per-render head collector used by the
// build-time prerender (scripts/prerender.ts). In the browser, usePageMeta
// updates document.head directly; during prerender there is no document, so
// usePageMeta records what the page asked for here and the prerender script
// writes it into that route's static HTML.

// The one place the site's main address is set. Canonical links, the
// sitemap, robots.txt, llms.txt and structured data all read it, so moving
// the site to another domain is a one-line change here.
export const SITE_URL = "https://madio.io";
export const SITE_NAME = "Madio Gruppo";

// Default share image for pages that don't set their own: a real showroom
// photo reads far better in WhatsApp / LinkedIn previews than the logo.
export const DEFAULT_OG_IMAGE_PATH = "/og-default.jpg";

export interface PageHead {
  title: string;
  description?: string;
  /** Absolute URL or site-relative path of the share image. */
  image?: string;
  /** Extra JSON-LD objects for this page (Organization is always added). */
  jsonLd?: object[];
  /** Keep the page out of search results (admin, unknown routes). */
  noindex?: boolean;
}

let collected: PageHead | null = null;

export const headCollector = {
  reset() {
    collected = null;
  },
  set(head: PageHead) {
    collected = head;
  },
  get(): PageHead | null {
    return collected;
  },
};

// The host (Hostinger) serves each prerendered page from its folder and
// redirects /about to /about/. Canonical links, the sitemap and structured
// data use the slash form, so they name the address that actually answers
// instead of one that redirects. Files (/llms.txt, /og-default.jpg) and the
// home page keep their form; any ?query or #hash stays after the slash.
export const withTrailingSlash = (p: string): string => {
  const cut = p.search(/[?#]/);
  const base = cut === -1 ? p : p.slice(0, cut);
  const rest = cut === -1 ? "" : p.slice(cut);
  if (base === "" || base.endsWith("/")) return p;
  const last = base.slice(base.lastIndexOf("/") + 1);
  if (last.includes(".")) return p;
  return `${base}/${rest}`;
};

export const absoluteUrl = (pathOrUrl: string): string =>
  /^https?:\/\//.test(pathOrUrl)
    ? pathOrUrl
    : `${SITE_URL}${withTrailingSlash(`${pathOrUrl.startsWith("/") ? "" : "/"}${pathOrUrl}`)}`;

export const breadcrumbJsonLd = (items: { name: string; path: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: it.name,
    item: absoluteUrl(it.path),
  })),
});

// Business details as published in the site footer and the Experience
// Center section of the home page. Only facts shown on the site go here.
const BUSINESS_ADDRESS = {
  "@type": "PostalAddress",
  streetAddress: "1st Floor, Road No.1, Plot No.25, Shilpa Hills, Kondapur",
  addressLocality: "Hyderabad",
  addressRegion: "Telangana",
  postalCode: "500084",
  addressCountry: "IN",
};

export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "LocalBusiness", "FurnitureStore", "HomeAndConstructionBusiness"],
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      alternateName: ["MADIO", "Madio Furniture", "Madio Architectural Plasters", "MAP", "Madio Doors and Windows"],
      description:
        "Hyderabad house of brands: Madio Furniture (design-led furniture), Madio Architectural Plasters (microcement, Venetian plaster and decorative finishes) and Madio Doors and Windows (architectural aluminium systems). Experience Center in Kondapur, Hyderabad.",
      url: `${SITE_URL}/`,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      image: `${SITE_URL}${DEFAULT_OG_IMAGE_PATH}`,
      email: "info@madio.in",
      telephone: ["+91 99486 01899", "+91 99486 01799", "+91 40 3520 9199"],
      address: BUSINESS_ADDRESS,
      hasMap: "https://maps.google.com/?q=Madio+Experience+Center+Shilpa+Hills+Kondapur+Hyderabad",
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
          opens: "10:00",
          closes: "20:00",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "sales",
          telephone: "+91 99486 01899",
          email: "info@madio.in",
          areaServed: "IN",
          availableLanguage: ["English"],
        },
        {
          "@type": "ContactPoint",
          contactType: "architects and interior designers",
          telephone: "+91 99486 01899",
          email: "info@madio.in",
          url: absoluteUrl("/architects"),
          areaServed: "IN",
        },
        {
          "@type": "ContactPoint",
          contactType: "showroom visits",
          telephone: "+91 99486 01899",
          url: absoluteUrl("/visit"),
          areaServed: "IN",
        },
      ],
      knowsAbout: [
        "Design-led furniture for homes and hospitality",
        "Microcement",
        "Venetian plaster",
        "Decorative architectural finishes",
        "Aluminium windows and doors",
        "Aluminium sliding windows and doors",
        "Casement windows",
        "Folding doors and large-format glazing",
        "Glass partitions",
        "Low-VOC wall finishes",
      ],
      potentialAction: {
        "@type": "ReserveAction",
        name: "Book a visit to the MADIO Experience Center",
        target: absoluteUrl("/visit"),
      },
      areaServed: [
        { "@type": "City", name: "Hyderabad" },
        { "@type": "Country", name: "India" },
      ],
      department: [
        {
          "@type": ["Organization", "FurnitureStore"],
          "@id": `${SITE_URL}/#madio-furniture`,
          name: "Madio Furniture",
          url: absoluteUrl("/furniture"),
          description:
            "Design-led furniture for residential and hospitality interiors: beds, bedside tables, daybeds, office furniture and sofas, outdoor furniture, mirrors, wall art and clocks.",
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": ["Organization", "HomeAndConstructionBusiness"],
          "@id": `${SITE_URL}/#map`,
          name: "Madio Architectural Plasters",
          alternateName: "MAP",
          url: absoluteUrl("/map"),
          description:
            "Microcement, Venetian plaster, exterior stucco, stone, metallic and facade finishes for interiors and exteriors, supplied and applied by our own team.",
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
        },
        {
          "@type": ["Organization", "HomeAndConstructionBusiness"],
          "@id": `${SITE_URL}/#madio-doors-windows`,
          name: "Madio Doors and Windows",
          url: absoluteUrl("/doors-windows"),
          description:
            "Architectural aluminium door and window systems: ultra-slim sliding, casement, large-format glazing, folding systems, glass partitions and motorised blinds, with a 10-year warranty per system.",
          parentOrganization: { "@id": `${SITE_URL}/#organization` },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: `${SITE_URL}/`,
      name: SITE_NAME,
      inLanguage: "en-IN",
      publisher: { "@id": `${SITE_URL}/#organization` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
  ],
};

/** FAQPage structured data from the same questions the page shows. */
export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((it) => ({
    "@type": "Question",
    name: it.q,
    acceptedAnswer: { "@type": "Answer", text: it.a },
  })),
});
