// ============================================================
// MADIO Doors & Windows — architect-facing content model.
//
// Everything here either restates client-confirmed data that already lives
// in doorsWindows.ts (catalogue specs, process copy, typologies) or is an
// empty, typed slot waiting for real client material (projects, documents).
// Do not add specifications, project names, client names, documents or
// prices that the client has not supplied.
// ============================================================

import { dwAsset, dwCategories, dwOpeningSystems, getCategoryPhotos } from "./doorsWindows";
import type { DWCategoryId } from "./doorsWindows";

import { DW_BASE, dwNavLinks } from "./dwNav";
export { DW_BASE, dwNavLinks };

export const DW_POSITIONING = {
  eyebrow: "Madio Doors & Windows",
  line: "Architectural Aluminium Systems",
  tagline: "Designed for Architecture. Engineered for Living.",
  support:
    "We work with architects, designers and homeowners to turn the openings in your drawings into aluminium doors and windows that look right and work every day.",
};

// WhatsApp — the number already published across the site.
export const DW_WHATSAPP_NUMBER = "919948601899";
export const dwWhatsAppLink = (text = "Hello Madio Doors and Windows, I'd like to discuss a project.") =>
  `https://wa.me/${DW_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
export const DW_EMAIL = "info@madio.in";

// --------------- Systems grouped by architectural application ---------------
// Only systems in Madio's 2026 product catalogue (plus the four categories
// already on the site). Lift-and-slide is not a catalogue system, so it has
// no group. Fixed glazing and insect mesh are
// configurations/options of the systems below and are covered on the
// Design & Materials page rather than given product pages of their own.
export interface DWApplicationGroup {
  id: string;
  title: string;
  body: string;
  systemIds: DWCategoryId[];
}

export const dwApplicationGroups: DWApplicationGroup[] = [
  {
    id: "sliding",
    title: "Sliding Windows & Doors",
    body: "Slim-sightline sliding systems in 2-track and 3-track frames, with interlock sightlines from 17 mm, wind load ratings from 0.8 to 2.8 kPa and pleated or shutter mosquito nets, from compact windows to full-height glass walls.",
    systemIds: ["ultra-slim", "vista-slim", "elite-gulf", "retro-gulf", "eco-gulf"],
  },
  {
    id: "large-format",
    title: "Large-Format Glazing",
    body: "Systems for the largest openings: Imperial Slim shutters up to 6000 × 3500 mm on rollers rated up to 500 kg with a 3.8 kPa wind load rating, in standard, all-way concealed and one-side concealed frames, and Vista Slim shutters up to 4500 × 3000 mm.",
    systemIds: ["imperial-slim", "imperial-slim-concealed", "imperial-slim-side-concealed", "vista-slim"],
  },
  {
    id: "casement",
    title: "Casement Doors & Windows",
    body: "A 50 mm casement door for openings up to 2500 × 1350 mm and a 40 mm casement window for compact rooms, both with single or multi-point locking.",
    systemIds: ["casement-door-50", "casement-window-40"],
  },
  {
    id: "folding",
    title: "Folding Systems",
    body: "The Bi-Fold sliding folding door, with panels 500 – 900 mm wide and up to 3500 mm high on stainless-steel rollers, for openings that need to clear completely.",
    systemIds: ["bifold"],
  },
  {
    id: "partitions",
    title: "Glass Partitions",
    body: "Eight single and double glass partition systems, from the 16 × 25 mm Ultraslim to the 100 mm Grandwall, in toughened glass with powder-coated profiles.",
    systemIds: [
      "ultraslim-16x25",
      "slimwall-25x50",
      "division-82",
      "division-82-dg",
      "division-85",
      "division-85-dg",
      "grandwall-100",
      "grandwall-100-dg",
    ],
  },
  {
    id: "blinds",
    title: "Motorised Integrated Blinds",
    body: "Motorised blind systems integrated within the glazed unit. Specifications are shared on request.",
    systemIds: ["motorised-integrated-blinds"],
  },
  {
    id: "also",
    title: "Also from Madio",
    body: "Aluminium systems that complete the building envelope and interior.",
    systemIds: ["metal-ceiling-systems", "balcony-railing-system", "modular-partition-facade"],
  },
];

/** A category has a public page once it has confirmed specs or photos. */
export const hasPublicPage = (id: DWCategoryId): boolean => {
  const meta = dwCategories.find((c) => c.id === id);
  return !!meta && (meta.isPopulated || getCategoryPhotos(id).length > 0);
};

// --------------- Architects & design professionals ---------------
// Wording follows the brief, limited to services Madio's own process copy
// (madioProcess in doorsWindows.ts) already describes. No structural
// engineering, calculations or in-house fabrication is claimed.
export const dwArchitectServices = [
  {
    title: "Architectural consultation",
    body: "We discuss the project, its design intent, the opening requirements and how each space will be used.",
  },
  {
    title: "System selection",
    body: "We recommend suitable systems from the Madio range for each opening, based on its size, use, orientation and climate.",
  },
  {
    title: "Material coordination",
    body: "Aluminium profiles, glazing, hardware and finishes are reviewed together, so the system supports the material palette of the project.",
  },
  {
    title: "Dimensional coordination",
    body: "Site assessment and precise measurement, so that every opening is quoted and produced to its built dimensions.",
  },
  {
    title: "Project quotation",
    body: "A project-specific quotation itemised opening by opening (typology, specification, width × height and area) from confirmed configurations and measurements.",
  },
  {
    title: "Installation coordination",
    body: "Specialist-trained installation teams follow Madio's installation protocols: weather-sealing, alignment, hardware calibration and protection of surrounding finishes.",
  },
  {
    title: "Project handover",
    body: "A post-installation quality audit and sign-off, warranty coverage documented per system, and care and maintenance guidance.",
  },
];

export const dwAudiences = [
  "Architects",
  "Interior designers",
  "Villa developers",
  "Builders",
  "Project consultants",
  "Hospitality and institutional project teams",
  "Homeowners building to a design",
];

// --------------- Technical resources ---------------
// A resource with `file` renders as a download; without one it renders as a
// "request" link into the consultation form. Add real files only (PDF/DWG
// supplied by the client), e.g. file: "/resources/madio-dw-catalogue-2026.pdf"
// placed in public/resources/. Never upload third-party documents under the
// Madio name.
export type DWResourceKind =
  | "Brochure"
  | "Catalogue"
  | "Profile drawings"
  | "Section drawings"
  | "Configuration diagrams"
  | "Glass specification"
  | "Hardware details"
  | "Finish chart"
  | "Installation guidance"
  | "Maintenance & care"
  | "Technical manual"
  | "CAD / BIM";

export interface DWResource {
  id: string;
  title: string;
  kind: DWResourceKind;
  description: string;
  systemIds?: DWCategoryId[];
  file?: string;
  fileFormat?: string;
}

export const dwResources: DWResource[] = [
  {
    id: "catalogue-2026",
    title: "Madio Doors & Windows Catalogue 2026",
    kind: "Catalogue",
    description: "The full system catalogue: product descriptions, track and frame dimensions, glass ranges and performance data.",
  },
  {
    id: "profile-drawings",
    title: "Profile drawings",
    kind: "Profile drawings",
    description: "Profile cross-sections for each window and door system.",
    systemIds: dwOpeningSystems.map((s) => s.id),
  },
  {
    id: "section-drawings",
    title: "Section and installation details",
    kind: "Section drawings",
    description: "Head, sill and jamb sections for detailing openings.",
    systemIds: dwOpeningSystems.map((s) => s.id),
  },
  {
    id: "configuration-diagrams",
    title: "Opening types catalogue: 49 options",
    kind: "Configuration diagrams",
    description:
      "49 window and door opening types drawn as elevations, each with an indicative size, panel operation, glass, hardware and finish: sliding, slide & fold, bi-fold, casement, fixed and door configurations. For quotation reference; final sizes follow site measurement.",
    file: "/resources/madio-opening-types-49-options.pdf",
    fileFormat: "PDF, 49 pages",
  },
  {
    id: "glass-spec",
    title: "Glass specification guide",
    kind: "Glass specification",
    description: "The glass thickness range each system accepts (4 – 38 mm across the range) and how glass is chosen for each opening, including options that help reduce outside noise.",
  },
  {
    id: "hardware",
    title: "Hardware and locking details",
    kind: "Hardware details",
    description: "Premium-grade, tested hardware: single, multi-point and top-and-bottom multi locking, and roller capacity by system.",
  },
  {
    id: "finish-chart",
    title: "Finish chart",
    kind: "Finish chart",
    description: "Powder-coated finishes in a wide range of colour options.",
  },
  {
    id: "installation",
    title: "Installation guidance",
    kind: "Installation guidance",
    description: "Opening preparation and site requirements before installation.",
  },
  {
    id: "maintenance",
    title: "Care and maintenance",
    kind: "Maintenance & care",
    description: "Cleaning, hardware adjustment and annual maintenance guidance for installed systems.",
  },
  {
    id: "cad-bim",
    title: "CAD / BIM files",
    kind: "CAD / BIM",
    description: "Drawing files for design and documentation, where available for the selected system.",
    systemIds: dwOpeningSystems.map((s) => s.id),
  },
];

export const resourcesForSystem = (id: DWCategoryId): DWResource[] =>
  dwResources.filter((r) => r.systemIds?.includes(id));

// --------------- Project portfolio ---------------
// Real Madio installations only. Inspiration or render imagery must set
// isInspiration: true and is labelled as such on the page. Architect names
// only with their permission.
export const dwProjectTypes = [
  "Luxury villas",
  "Premium residences",
  "Apartments",
  "Commercial projects",
  "Hospitality projects",
  "Renovation projects",
] as const;
export type DWProjectType = (typeof dwProjectTypes)[number];

export interface DWProject {
  slug: string;
  name: string;
  location?: string;
  type: DWProjectType;
  architect?: string;
  systemIds: DWCategoryId[];
  configurations?: string[];
  glassAndFinish?: string;
  photos: { src: string; alt: string }[];
  installationNotes?: string;
  challengeAndSolution?: string;
  isInspiration?: boolean;
}

// From "Madio Portfolio 2026" (client-supplied deck): photos captioned there
// as Madio installations. Name, location and architect were not given, so
// they are not stated.
const projectPhoto = (...photos: [name: string, alt: string][]) =>
  photos.flatMap(([name, alt]) => {
    const src = dwAsset(name);
    return src ? [{ src, alt }] : [];
  });

export const dwProjects: DWProject[] = [
  {
    slug: "luxury-residence-slim-sliding",
    name: "Luxury residence",
    type: "Premium residences",
    systemIds: [],
    configurations: ["Slim sliding systems"],
    // The second photo is another view of the same site, supplied with the
    // client's first D&W photos (src/assets/doors-windows/slim-sliding.png).
    photos: projectPhoto(
      ["project-luxury-residence-sliding", "Madio slim sliding system across a full-width living room opening onto a terrace, installed"],
      ["project-luxury-residence-sliding-2", "The same Madio slim sliding installation seen straight on, three panels closed across the terrace opening"],
    ),
    installationNotes: "Installed. Photographed before interior finishing.",
  },
  {
    slug: "residence-fixed-window",
    name: "Residence, fixed window system",
    type: "Premium residences",
    systemIds: [],
    configurations: ["Fixed window system"],
    // Second photo: another view of the same site (src/assets/doors-windows/casement-50mm.png).
    photos: projectPhoto(
      ["project-fixed-window", "Madio fixed window system during installation in a residence, site protection still in place"],
      ["project-fixed-window-2", "Close view of the same Madio installation, glazed frames in place while site work continues"],
    ),
    installationNotes: "Photographed during installation.",
  },
];

// --------------- Consultation form options ---------------
export const dwRoles = [
  "Architect",
  "Interior designer",
  "Developer",
  "Builder / contractor",
  "Project consultant",
  "Homeowner",
  "Other",
];

export const dwProjectStages = [
  "Concept design",
  "Design development",
  "Tender / costing",
  "Under construction",
  "Ready for windows",
  "Renovation",
];

export const dwTimelines = ["Within 1 month", "1 to 3 months", "3 to 6 months", "More than 6 months", "Not decided yet"];

export const dwConsultProjectTypes = [
  "Luxury villa",
  "Premium residence",
  "Apartment",
  "Commercial",
  "Hospitality",
  "Institutional",
  "Renovation",
];

// Area convention used by Madio's quotations (CRM: sft = W×H mm / 90,000).
export const SFT_DIVISOR = 90_000;
export const openingSft = (widthMm: number, heightMm: number, qty = 1): number =>
  widthMm > 0 && heightMm > 0 && qty > 0 ? (widthMm * heightMm * qty) / SFT_DIVISOR : 0;
