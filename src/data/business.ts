// MADIO contact facts used by the group pages (About, For Architects, Visit,
// Contact). Every value here is already published on the site — footer,
// Experience Center section and structured data in src/lib/seo.ts. Change a
// fact here and in seo.ts together.

export const EXPERIENCE_CENTER = {
  name: "Madio Experience Center",
  streetLine: "1st Floor, Road No.1, Plot No.25, Shilpa Hills",
  locality: "Kondapur, Hyderabad, Telangana 500084",
  fullAddress: "1st Floor, Road No.1, Plot No.25, Shilpa Hills, Kondapur, Hyderabad, Telangana 500084, India",
  hours: "Open daily · 10:00 AM – 8:00 PM",
  mapsUrl: "https://maps.google.com/?q=Madio+Experience+Center+Shilpa+Hills+Kondapur+Hyderabad",
};

export const PHONES = [
  { label: "+91 99486 01899", tel: "+919948601899" },
  { label: "+91 99486 01799", tel: "+919948601799" },
  { label: "040 3520 9199", tel: "+914035209199" },
];

export const EMAIL = "info@madio.in";
export const WHATSAPP_NUMBER = "919948601899";

export const whatsappLink = (text?: string): string =>
  `https://wa.me/${WHATSAPP_NUMBER}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const mailtoLink = (subject: string, body?: string): string =>
  `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ""}`;

// The three brands, as named everywhere on the site.
export const BRANDS = [
  {
    key: "furniture",
    name: "Madio Furniture",
    href: "/furniture",
    summary:
      "Beds, bedside tables, daybeds, sofas and office furniture, outdoor furniture, mirrors, wall art, clocks, and coffee and cafe tables for residential and hospitality interiors.",
  },
  {
    key: "map",
    name: "Madio Architectural Plasters (MAP)",
    href: "/map",
    summary:
      "Microcement, Venetian plaster, exterior stucco, stone, metallic and facade finishes for interiors and exteriors, supplied and applied by our own team.",
  },
  {
    key: "doors-windows",
    name: "Madio Doors and Windows",
    href: "/doors-windows",
    summary:
      "Architectural aluminium systems: ultra-slim sliding, casement, large-format glazing, folding systems, glass partitions and motorised blinds, with a 10-year warranty per system.",
  },
] as const;
