// ============================================================
// MADIO Doors & Windows — data model and catalogue
//
// SOURCE OF TRUTH: the 2026 product catalogue "Madio Doors & Windows —
// Product Catalogue" (client-supplied PDF, 2026-11) for system names and
// specs; "Madio Catalogue 2026 — Visual Masterpiece.pdf" + handwritten
// planning notes (2026-07-16) for the general copy (process, materials,
// standards, comparison). The earlier HL-named systems were replaced by the
// 2026 range on the client's instruction.
//
// CORRECTIONS APPLIED — do not revert without client sign-off:
//   1. The source PDF calls Madio "a premium manufacturer." Madio does not
//      manufacture in-house — systems are custom-engineered to Madio's spec
//      by a production partner. All copy here is reworded to avoid
//      "manufacturer" / "we manufacture" / "our factory" framing, and the
//      production partner is never named.
//   2. The source PDFs claim 15 years (and, in the 2026 catalogue, 12 years
//      for sliding and casement, 15 for partitions). The
//      client has only confirmed 10 years as current truth, and specifically
//      per-product (not a sitewide guarantee). Every warranty field below is
//      "10 Years", stored per-system and hasValue()-gated in the UI — never
//      hardcoded as a single banner claim — so individual systems can be
//      corrected independently once the client confirms further.
//      The figure lives in DW_WARRANTY below, so a confirmed change is a
//      one-line edit that flows to every system and the standards table.
//
// Every other spec below (dimensions, track widths, wind load, glass
// thickness, load capacity, locking systems, material comparison, typologies,
// process steps, performance standards) is real, unaltered client data.
// ============================================================

// --------------- Category types ---------------
// The static baseline (categories with real client-supplied catalogue data)
// lives in shared/doorsWindowsCategories.ts so Vercel serverless functions
// (api/*.ts) can validate against it without pulling in Vite-only code
// (import.meta.glob etc.) — same reasoning as furniture.ts /
// shared/furnitureCategories.ts. Admin-created categories (category
// management, Phase A) have no catalogue data by construction, are fetched
// fresh from Cloudinary at build time, and are merged in below — so
// DWCategoryId widens to plain `string` here rather than staying the static
// union, same as furniture.ts's FurnitureCategoryId.
export type DWCategoryId = string;
export interface DWCategoryMeta {
  id: DWCategoryId;
  name: string;
  description: string;
  isPopulated: boolean;
  confirmedNote?: string;
  panelConfigs?: string[];
}
import { doorsWindowsCategories as staticDWCategories, isDoorsWindowsCategoryId as isStaticDWCategoryId } from "../../shared/doorsWindowsCategories";
import { dynamicDoorsWindowsCategories } from "./dynamicCategories.generated";
import dwCategoryPhotosByCategory from "./dwCategoryPhotos.generated";

export const dwCategories: DWCategoryMeta[] = [
  ...staticDWCategories,
  ...dynamicDoorsWindowsCategories.map((dc) => ({
    id: dc.id,
    name: dc.name,
    description: "",
    isPopulated: false,
  })),
];

export const isDWCategoryId = (s: string): boolean =>
  isStaticDWCategoryId(s) || dynamicDoorsWindowsCategories.some((dc) => dc.id === s);

// Confirmed warranty figure, per system. See correction note 2 above.
export const DW_WARRANTY = "10 Years";

// --------------- Product (populated systems) types ---------------

export interface DWTrackValue {
  twoTrack?: string;
  threeTrack?: string;
}

export interface DWSystemSpec {
  // Track table — 2-track / 3-track sliding systems only.
  trackWidth?: DWTrackValue;
  // Frame / visible height and interlock sightline.
  frameWidth?: string;
  frameHeight?: string;
  interlock?: string;

  // Flat specification table — populated where the PDF documents a value.
  glassThickness?: string;
  maxHeight?: string;
  maxWidth?: string;
  lockingSystem?: string;
  netOption?: string;
  loadCapacity?: string;
  windLoad?: string;

  // Per-product, hasValue()-gated — see correction note at top of file.
  warranty?: string;
}

export interface DWSpecRow {
  label: string;
  value: string;
}

export interface DWVisual {
  src: string;
  alt: string;
  // "catalogue": imagery from the Madio 2026 catalogue (not a project photo).
  kind: "catalogue";
}

export interface DWSystem {
  id: DWCategoryId;
  name: string;
  tagline: string;
  family: DWFamily;
  badge?: string;
  description: string;
  // The catalogue's own spec table, row for row, in its order.
  specRows: DWSpecRow[];
  // The catalogue's highlight tags (warranty tags left out on purpose).
  highlights: string[];
  coreFeatures: string[];
  // Normalised subset of specRows, used for comparison tables and cards.
  specs: DWSystemSpec;
  bestFor: string;
  images: string[];
  // Illustrative catalogue imagery, never presented as a Madio installation.
  visual?: DWVisual;
}

// Vite glob: resolves clean product photography once the client supplies it.
// Catalogue PDF renders are physical-book photography (visible page spread/
// binding) and are not used here — same standard applied to furniture.ts,
// where raw catalogue crops are excluded in favour of a "coming soon" state.
const _dwImgs = import.meta.glob<string>(
  "../assets/doors-windows/*.{png,jpeg,jpg,webp}",
  { eager: true, import: "default" },
);

// Client-uploaded photos for a category, via the admin upload tool — same
// Cloudinary-sourced pipeline as Furniture (see furniture.ts's
// cloudinaryImagesFor). Cloudinary photos come first so a system's primary
// display image (images[0]) is real client photography once any exists;
// the static glob below is a fallback only, kept for parity with Furniture's
// transitional pattern (in practice always empty for D&W — no filename in
// src/assets/doors-windows/ matches a category id).
function dwImg(id: string): string[] {
  const cloudinaryUrls = getCategoryPhotos(id as DWCategoryId).map((p) => p.secureUrl);
  const png = _dwImgs[`../assets/doors-windows/${id}.png`];
  const jpeg = _dwImgs[`../assets/doors-windows/${id}.jpeg`];
  const jpg = _dwImgs[`../assets/doors-windows/${id}.jpg`];
  const staticUrl = png ?? jpeg ?? jpg;
  return staticUrl ? [...cloudinaryUrls, staticUrl] : cloudinaryUrls;
}

// Every Cloudinary photo uploaded for a category, with its stable MDW-XXX
// code — used both by dwImg() above (populated systems) and by
// DoorsWindows.tsx / DoorsWindowsDetail.tsx to render a real photo grid for
// an un-populated category once it has client photos, replacing the
// "Coming Soon" state (same pattern Bar Chairs uses in Furniture).
export interface DWCategoryPhoto {
  productCode: string;
  secureUrl: string;
  createdAt: string;
}

// Most recently uploaded first — same reasoning as Furniture's
// FurnitureCategoryPage.tsx: Cloudinary's own creation timestamp, not code
// order, is the correct sort key.
export const getCategoryPhotos = (id: DWCategoryId): DWCategoryPhoto[] =>
  [...(dwCategoryPhotosByCategory[id] ?? [])].sort((a, b) =>
    a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0,
  );

// --------------- The 2026 range ---------------
// Source: "Madio Doors & Windows — Product Catalogue" (client-supplied PDF,
// 2026-11). Names, subtitles, spec rows and highlight tags are copied as the
// catalogue prints them. Two deliberate exclusions, per the correction notes
// above: the catalogue's per-system warranty figures (12 / 15 years) are NOT
// shown (DW_WARRANTY stays the confirmed figure until the client confirms a
// change), and nothing here says Madio manufactures in-house.
// Photos: the catalogue's own imagery is illustrative (not Madio
// installations), so it sits in `visual` and is captioned as such on the page.
// Real client photography uploaded via /admin/upload always comes first.

export type DWFamily = "sliding-folding" | "casement" | "glass-partitions";

export const dwFamilies: { id: DWFamily; title: string }[] = [
  { id: "sliding-folding", title: "Sliding & Folding" },
  { id: "casement", title: "Casement Doors & Windows" },
  { id: "glass-partitions", title: "Glass Partitions" },
];

const visuals = import.meta.glob<string>("../assets/dw2026/*.webp", { eager: true, import: "default" });
// Catalogue images that show a different kind of opening from the system they
// were filed under (Phantom: ornate glazed screens; Titan 40: arched hinged
// doors). These systems are drawn as elevations instead until a real photo
// of the system exists. Division 82's image shows perimeter windows, not a
// partition.
// Catalogue images shared by more than one partition system (byte-identical
// files) are shown once only, on the first system that uses them, so no two
// system pages carry the same picture.
const offTopicVisuals = new Set<string>(["division-82", "division-85-dg", "ultraslim-16x25", "slimwall-25x50", "grandwall-100"]);
const visual = (id: string, alt: string): DWVisual | undefined => {
  if (offTopicVisuals.has(id)) return undefined;
  const src = visuals[`../assets/dw2026/${id}.webp`];
  return src ? { src, alt, kind: "catalogue" } : undefined;
};
export const dwAsset = (name: string): string | undefined => visuals[`../assets/dw2026/${name}.webp`];

const row = (label: string, value: string): DWSpecRow => ({ label, value });

interface DWSystemInput extends Omit<DWSystem, "images" | "visual" | "coreFeatures" | "bestFor"> {
  visualAlt: string;
  bestFor?: string;
}

const sys = (s: DWSystemInput): DWSystem => {
  const { visualAlt, ...rest } = s;
  return {
    ...rest,
    coreFeatures: rest.highlights,
    bestFor: rest.bestFor ?? "",
    images: dwImg(rest.id),
    visual: visual(rest.id, visualAlt),
    specs: { ...rest.specs, warranty: DW_WARRANTY },
  };
};

export const dwSystems: DWSystem[] = [
  // ---------------- Sliding & Folding ----------------
  sys({
    id: "imperial-slim",
    name: "Madio Imperial Slim",
    tagline: "Minimal-Frame Large-Format Sliding System",
    family: "sliding-folding",
    badge: "Signature",
    description:
      "The largest sliding system in the range, for floor-to-ceiling glass walls. Ultra-slim frames keep the view almost uninterrupted: shutters up to 6000 mm high and 3500 mm wide on rollers rated up to 500 kg, 20 – 38 mm glass, a 17 mm interlock sightline, top-and-bottom multi locking, an integrated pleated mosquito net and a 3.8 kPa wind load rating.",
    specRows: [
      row("Track Frame Width", "164 mm"),
      row("Track Frame Height", "68 mm"),
      row("Interlock Sightline", "17 mm"),
      row("Glass Thickness", "20 – 38 mm"),
      row("Max Shutter Height", "6000 mm"),
      row("Max Shutter Width", "3500 mm"),
      row("Locking Type", "Multi Locking (Top & Bottom)"),
      row("Mosquito Net", "Integrated Pleated"),
      row("Roller Capacity", "Up to 500 kg"),
      row("Wind Load Capacity", "3.8 kPa"),
    ],
    highlights: ["17 mm interlock", "Shutters to 6000 × 3500 mm", "Rollers to 500 kg", "3.8 kPa wind load", "Integrated pleated net"],
    specs: { frameWidth: "164 mm", frameHeight: "68 mm", interlock: "17 mm", glassThickness: "20 – 38 mm", maxHeight: "6000 mm", maxWidth: "3500 mm", lockingSystem: "Multi locking (top & bottom)", netOption: "Integrated pleated net", loadCapacity: "Up to 500 kg", windLoad: "3.8 kPa" },
    bestFor: "Double-height living rooms, villas and penthouses with very large openings.",
    visualAlt: "Floor-to-ceiling slim-framed sliding glass wall",
  }),
  sys({
    id: "imperial-slim-concealed",
    name: "Madio Imperial Slim Concealed",
    tagline: "All-Way Concealed Frame Sliding System",
    family: "sliding-folding",
    description:
      "The Imperial Slim with its frame and track fully set into the surrounding walls, floor and ceiling. Only the glass shows, so the closed opening reads as a clear pane that slides away into a pocket. Shutters up to 6000 mm high and 3500 mm wide, 20 – 38 mm glass, rollers up to 500 kg and top-and-bottom multi locking.",
    specRows: [
      row("Track Frame Width", "225 mm"),
      row("Track Frame Height", "105 mm"),
      row("Interlock Sightline", "17 mm"),
      row("Glass Thickness", "20 – 38 mm"),
      row("Max Shutter Height", "6000 mm"),
      row("Max Shutter Width", "3500 mm"),
      row("Locking Type", "Multi Locking (Top & Bottom)"),
      row("Mosquito Net", "Not available"),
      row("Roller Capacity", "Up to 500 kg"),
    ],
    highlights: ["Frame hidden in walls, floor and ceiling", "225 × 105 mm track frame", "Shutters to 6000 × 3500 mm", "Rollers to 500 kg"],
    specs: { frameWidth: "225 mm", frameHeight: "105 mm", interlock: "17 mm", glassThickness: "20 – 38 mm", maxHeight: "6000 mm", maxWidth: "3500 mm", lockingSystem: "Multi locking (top & bottom)", loadCapacity: "Up to 500 kg" },
    bestFor: "Statement openings where the frame should disappear completely; planned with the civil work.",
    visualAlt: "Frameless-looking glass opening with the frame hidden in the walls",
  }),
  sys({
    id: "imperial-slim-side-concealed",
    name: "Madio Imperial Slim Side-Concealed",
    tagline: "One-Side Concealed Sliding Door",
    family: "sliding-folding",
    description:
      "The Imperial Slim with the frame and rails hidden on one side, so the door appears to float and the opening feels lighter. Same capacity as the standard system: shutters up to 6000 mm high and 3500 mm wide, 20 – 38 mm glass, rollers up to 500 kg and top-and-bottom multi locking.",
    specRows: [
      row("Track Frame Width", "164 mm"),
      row("Track Frame Height", "68 mm"),
      row("Interlock Sightline", "17 mm"),
      row("Glass Thickness", "20 – 38 mm"),
      row("Max Shutter Height", "6000 mm"),
      row("Max Shutter Width", "3500 mm"),
      row("Locking Type", "Multi Locking (Top & Bottom)"),
      row("Mosquito Net", "Not available"),
      row("Roller Capacity", "Up to 500 kg"),
    ],
    highlights: ["Frame hidden on one side", "Floating-door look", "Shutters to 6000 × 3500 mm", "Top & bottom multi locking"],
    specs: { frameWidth: "164 mm", frameHeight: "68 mm", interlock: "17 mm", glassThickness: "20 – 38 mm", maxHeight: "6000 mm", maxWidth: "3500 mm", lockingSystem: "Multi locking (top & bottom)", loadCapacity: "Up to 500 kg" },
    bestFor: "Living-to-terrace doors where one edge of the frame should vanish into the wall.",
    visualAlt: "Large sliding door with its frame hidden on one side",
  }),
  sys({
    id: "vista-slim",
    name: "Madio Vista Slim",
    tagline: "Premium Slim Sliding System",
    family: "sliding-folding",
    description:
      "A premium slim sliding system for wide, light-filled openings, in 2-track and 3-track frames. Shutters reach 4500 mm high and 3000 mm wide on rollers up to 300 kg, with 12 – 32 mm glass, a 17 mm interlock sightline, top-and-bottom multi locking, a pleated mosquito net and a 2.8 kPa wind load rating.",
    specRows: [
      row("2-Track Frame Width", "150 mm"),
      row("3-Track Frame Width", "217 mm"),
      row("Track Frame Height", "31 mm"),
      row("Interlock Sightline", "17 mm"),
      row("Glass Thickness", "12 – 32 mm"),
      row("Max Shutter Height", "4500 mm"),
      row("Max Shutter Width", "3000 mm"),
      row("Locking Type", "Multi Locking (Top & Bottom)"),
      row("Mosquito Net", "Pleated"),
      row("Roller Capacity", "Up to 300 kg"),
      row("Wind Load Capacity", "2.8 kPa"),
    ],
    highlights: ["31 mm frame height", "17 mm interlock", "12 – 32 mm glass", "2.8 kPa wind load", "Rollers to 300 kg"],
    specs: { trackWidth: { twoTrack: "150 mm", threeTrack: "217 mm" }, frameHeight: "31 mm", interlock: "17 mm", glassThickness: "12 – 32 mm", maxHeight: "4500 mm", maxWidth: "3000 mm", lockingSystem: "Multi locking (top & bottom)", netOption: "Pleated net", loadCapacity: "Up to 300 kg", windLoad: "2.8 kPa" },
    bestFor: "Luxury apartments and villas: living rooms, balconies and terraces.",
    visualAlt: "Wide sliding glass doors opening a living room to the outside",
  }),
  sys({
    id: "elite-gulf",
    name: "Madio Elite Gulf",
    tagline: "Heavy-Duty Slim Sliding System",
    family: "sliding-folding",
    badge: "Heavy Duty",
    description:
      "A heavy-duty slim sliding system for large openings that need strength as much as a clean sightline. 2-track and 3-track frames take 10 – 28 mm glass and shutters up to 4000 mm high and 2100 mm wide on rollers up to 250 kg, with single or multi-point locking, a shutter or pleated mosquito net and a 2.8 kPa wind load rating.",
    specRows: [
      row("2-Track Frame Width", "108 mm"),
      row("3-Track Frame Width", "161 mm"),
      row("Track Frame Height", "41 mm"),
      row("Interlock Sightline", "21 mm"),
      row("Glass Thickness", "10 – 28 mm"),
      row("Max Shutter Height", "4000 mm"),
      row("Max Shutter Width", "2100 mm"),
      row("Locking Type", "Single / Multi-Point"),
      row("Mosquito Net", "Shutter / Pleated"),
      row("Roller Capacity", "Up to 250 kg"),
      row("Wind Load Capacity", "2.8 kPa"),
    ],
    highlights: ["Heavy-duty 41 mm frame", "10 – 28 mm glass", "Shutters to 4000 mm high", "2.8 kPa wind load"],
    specs: { trackWidth: { twoTrack: "108 mm", threeTrack: "161 mm" }, frameHeight: "41 mm", interlock: "21 mm", glassThickness: "10 – 28 mm", maxHeight: "4000 mm", maxWidth: "2100 mm", lockingSystem: "Single / multi-point", netOption: "Shutter or pleated net", loadCapacity: "Up to 250 kg", windLoad: "2.8 kPa" },
    bestFor: "High-rise apartments and commercial buildings with large, wind-exposed openings.",
    visualAlt: "Large heavy-duty sliding window in a residential facade",
  }),
  sys({
    id: "ultra-slim",
    name: "Madio Ultra Slim",
    tagline: "Minimal Sliding Window",
    family: "sliding-folding",
    badge: "Most Popular",
    description:
      "A minimal sliding window with a 28 mm frame height and a 19 mm interlock sightline, in 2-track and 3-track frames. Shutters reach 3600 mm high and 2000 mm wide on rollers up to 250 kg, with 5 – 20 mm glass, top-and-bottom multi locking, a pleated mosquito net and a 2 kPa wind load rating.",
    specRows: [
      row("2-Track Frame Width", "118 mm"),
      row("3-Track Frame Width", "173 mm"),
      row("Track Frame Height", "28 mm"),
      row("Interlock Sightline", "19 mm"),
      row("Glass Thickness", "5 – 20 mm"),
      row("Max Shutter Height", "3600 mm"),
      row("Max Shutter Width", "2000 mm"),
      row("Locking Type", "Multi Locking (Top & Bottom)"),
      row("Mosquito Net", "Pleated"),
      row("Roller Capacity", "Up to 250 kg"),
      row("Wind Load Capacity", "2 kPa"),
    ],
    highlights: ["28 mm frame height", "19 mm interlock", "Shutters to 3600 mm high", "Pleated net"],
    specs: { trackWidth: { twoTrack: "118 mm", threeTrack: "173 mm" }, frameHeight: "28 mm", interlock: "19 mm", glassThickness: "5 – 20 mm", maxHeight: "3600 mm", maxWidth: "2000 mm", lockingSystem: "Multi locking (top & bottom)", netOption: "Pleated net", loadCapacity: "Up to 250 kg", windLoad: "2 kPa" },
    bestFor: "Modern homes and premium projects: bedrooms, living rooms and balconies.",
    visualAlt: "Slim-framed sliding window in a modern home",
  }),
  sys({
    id: "retro-gulf",
    name: "Madio Retro Gulf",
    tagline: "Classic Gulf-Style Sliding System",
    family: "sliding-folding",
    description:
      "A Gulf-style sliding system with slim aluminium profiles, for classic proportions with modern performance. 2-track and 3-track frames take 5 – 23 mm glass and shutters up to 3500 mm high and 2000 mm wide on rollers up to 120 kg, with single or multi-point locking, a shutter or pleated mosquito net and a 1.8 kPa wind load rating.",
    specRows: [
      row("2-Track Frame Width", "100 mm"),
      row("3-Track Frame Width", "150 mm"),
      row("Track Frame Height", "41 mm"),
      row("Interlock Sightline", "25 mm"),
      row("Glass Thickness", "5 – 23 mm"),
      row("Max Shutter Height", "3500 mm"),
      row("Max Shutter Width", "2000 mm"),
      row("Locking Type", "Single / Multi-Point"),
      row("Mosquito Net", "Shutter / Pleated"),
      row("Roller Capacity", "Up to 120 kg"),
      row("Wind Load Capacity", "1.8 kPa"),
    ],
    highlights: ["Gulf-style profiles", "5 – 23 mm glass", "Shutter or pleated net", "1.8 kPa wind load"],
    specs: { trackWidth: { twoTrack: "100 mm", threeTrack: "150 mm" }, frameHeight: "41 mm", interlock: "25 mm", glassThickness: "5 – 23 mm", maxHeight: "3500 mm", maxWidth: "2000 mm", lockingSystem: "Single / multi-point", netOption: "Shutter or pleated net", loadCapacity: "Up to 120 kg", windLoad: "1.8 kPa" },
    bestFor: "Residential and commercial projects that want a classic look with low maintenance.",
    visualAlt: "Classic sliding window in a residential room",
  }),
  sys({
    id: "eco-gulf",
    name: "Madio Eco Gulf",
    tagline: "Value Slim Sliding System",
    family: "sliding-folding",
    description:
      "A slim sliding system that balances style, quality and value, for new homes and renovations. 2-track and 3-track frames take 5 – 11.5 mm glass and shutters up to 2100 mm high and 1200 mm wide on rollers up to 80 kg, with single or multi-point locking, a shutter or pleated mosquito net and a 0.8 kPa wind load rating.",
    specRows: [
      row("2-Track Frame Width", "83 mm"),
      row("3-Track Frame Width", "120 mm"),
      row("Track Frame Height", "41 mm"),
      row("Interlock Sightline", "19 mm"),
      row("Glass Thickness", "5 – 11.5 mm"),
      row("Max Shutter Height", "2100 mm"),
      row("Max Shutter Width", "1200 mm"),
      row("Locking Type", "Single / Multi-Point"),
      row("Mosquito Net", "Shutter / Pleated"),
      row("Roller Capacity", "Up to 80 kg"),
      row("Wind Load Capacity", "0.8 kPa"),
    ],
    highlights: ["Compact 83 mm 2-track frame", "5 – 11.5 mm glass", "For standard window sizes", "Shutter or pleated net"],
    specs: { trackWidth: { twoTrack: "83 mm", threeTrack: "120 mm" }, frameHeight: "41 mm", interlock: "19 mm", glassThickness: "5 – 11.5 mm", maxHeight: "2100 mm", maxWidth: "1200 mm", lockingSystem: "Single / multi-point", netOption: "Shutter or pleated net", loadCapacity: "Up to 80 kg", windLoad: "0.8 kPa" },
    bestFor: "New homes, renovations, kitchens and bedrooms with standard window sizes.",
    visualAlt: "Compact sliding window in a home",
  }),
  sys({
    id: "bifold",
    name: "Madio Bi-Fold",
    tagline: "Sliding Folding Door System",
    family: "sliding-folding",
    description:
      "A sliding folding door that stacks its panels to the side, so a wide opening can clear almost completely. Stainless-steel rollers, high-quality hinges and multi-point locking give smooth, secure operation, with panels 500 – 900 mm wide and 1900 – 3500 mm high, up to 120 kg each.",
    specRows: [
      row("Shutter Width", "500 – 900 mm"),
      row("Shutter Height", "1900 – 3500 mm"),
      row("Frame Width", "80 mm"),
      row("Frame Height", "50 mm"),
      row("Load Bearing", "Up to 120 kg"),
      row("Rollers", "Stainless Steel"),
      row("Locking Type", "Multi-Point"),
    ],
    highlights: ["Smooth Sliding", "Enhanced Security", "Long-Lasting Durability"],
    specs: { frameWidth: "80 mm", frameHeight: "50 mm", maxHeight: "3500 mm", maxWidth: "900 mm per panel", lockingSystem: "Multi-point", loadCapacity: "Up to 120 kg per panel" },
    bestFor: "Living rooms, cafes and terraces that open fully to the outside.",
    visualAlt: "Folding glass doors opening a living room fully to a garden",
  }),
  // ---------------- Casement Doors & Windows ----------------
  sys({
    id: "casement-door-50",
    name: "Madio Casement Door 50",
    tagline: "50 mm Hinged Door System",
    family: "casement",
    description:
      "A 50 mm hinged casement door for larger openings, built on reinforced profiles with premium hardware. It takes 5 – 38 mm glass and shutters up to 2500 mm high and 1350 mm wide, with single or multi-point locking.",
    specRows: [
      row("Frame Width", "50 mm"),
      row("Frame Height", "46 mm"),
      row("Glass Thickness", "5 – 38 mm"),
      row("Max Shutter Height", "2500 mm"),
      row("Max Shutter Width", "1350 mm"),
      row("Locking Type", "Single / Multi-Point"),
    ],
    highlights: ["Hinged door to 2500 × 1350 mm", "5 – 38 mm glass", "Reinforced 50 mm profile", "Single / multi-point locking"],
    specs: { frameWidth: "50 mm", frameHeight: "46 mm", glassThickness: "5 – 38 mm", maxHeight: "2500 mm", maxWidth: "1350 mm", lockingSystem: "Single / multi-point" },
    bestFor: "Main balcony and terrace doors, and commercial entrances.",
    visualAlt: "Hinged aluminium glass door opening onto a terrace",
  }),
  sys({
    id: "casement-window-40",
    name: "Madio Casement Window 40",
    tagline: "40 mm Casement Window",
    family: "casement",
    description:
      "A slim, lightweight 40 mm casement window for ventilation and daylight in compact rooms. It takes 4 – 24 mm glass and shutters up to 1900 mm high and 700 mm wide, with single or multi-point locking.",
    specRows: [
      row("Frame Width", "40 mm"),
      row("Frame Height", "39 mm"),
      row("Glass Thickness", "4 – 24 mm"),
      row("Max Shutter Height", "1900 mm"),
      row("Max Shutter Width", "700 mm"),
      row("Locking Type", "Single / Multi-Point"),
    ],
    highlights: ["Slim 40 mm profile", "4 – 24 mm glass", "For kitchens and bathrooms", "Single / multi-point locking"],
    specs: { frameWidth: "40 mm", frameHeight: "39 mm", glassThickness: "4 – 24 mm", maxHeight: "1900 mm", maxWidth: "700 mm", lockingSystem: "Single / multi-point" },
    bestFor: "Kitchens, bathrooms, hallways and other compact rooms.",
    visualAlt: "Casement window opened for ventilation",
  }),
  // ---------------- Glass Partitions ----------------
  sys({
    id: "division-82",
    name: "Madio Division 82",
    tagline: "82 mm Single Glass Partition",
    family: "glass-partitions",
    description:
      "An 82 mm partition with one pane of 6 mm toughened glass. A 12 mm dual-slide board can share the frame, so solid and glazed bays run on one line. For cabins and meeting rooms where a single pane is enough.",
    specRows: [
      row("System depth", "82 mm"),
      row("Glazing", "Single glass"),
      row("Glass Type", "6 mm toughened"),
      row("Partition Board", "12 mm, dual slide"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["82 mm frame", "Single 6 mm toughened glass", "12 mm dual-slide board"],
    specs: { glassThickness: "6 mm toughened" },
    visualAlt: "Frosted glass partition wall in an open interior",
  }),
  sys({
    id: "division-82-dg",
    name: "Madio Division 82 DG",
    tagline: "82 mm Double Glass Partition",
    family: "glass-partitions",
    description:
      "The Division 82 frame with two panes of 6 mm toughened glass. The space between the panes can hold a motorised curtain, so a room goes from open to private without anything on the glass to clean.",
    specRows: [
      row("System depth", "82 mm"),
      row("Glazing", "Double glass"),
      row("Glass Type", "6 mm toughened"),
      row("Partition Board", "12 mm, dual slide"),
      row("Finish", "Powder coated"),
      row("Special Feature", "Motorised curtain, optional"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["82 mm frame", "Two panes of 6 mm toughened glass", "Motorised curtain option"],
    specs: { glassThickness: "6 mm toughened" },
    visualAlt: "Glazed mezzanine partition above a lounge",
  }),
  sys({
    id: "division-85",
    name: "Madio Division 85",
    tagline: "85 mm Single Glass Partition",
    family: "glass-partitions",
    description:
      "An 85 mm partition with one pane of 6 mm toughened glass and a 12 mm dual-slide board option. The deeper frame suits longer runs of glass in offices and showrooms.",
    specRows: [
      row("System depth", "85 mm"),
      row("Glazing", "Single glass"),
      row("Glass Type", "6 mm toughened"),
      row("Partition Board", "12 mm, dual slide"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["85 mm frame", "Single 6 mm toughened glass", "12 mm dual-slide board"],
    specs: { glassThickness: "6 mm toughened" },
    visualAlt: "Office cabin enclosed by a glass partition",
  }),
  sys({
    id: "division-85-dg",
    name: "Madio Division 85 DG",
    tagline: "85 mm Double Glass Partition",
    family: "glass-partitions",
    description:
      "The Division 85 frame with two panes of 6 mm toughened glass and a motorised curtain option between them, for rooms that need to close off at the touch of a switch.",
    specRows: [
      row("System depth", "85 mm"),
      row("Glazing", "Double glass"),
      row("Glass Type", "6 mm toughened"),
      row("Partition Board", "12 mm, dual slide"),
      row("Finish", "Powder coated"),
      row("Special Feature", "Motorised curtain, optional"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["85 mm frame", "Two panes of 6 mm toughened glass", "Motorised curtain option"],
    specs: { glassThickness: "6 mm toughened" },
    visualAlt: "Frosted double glass partition wall",
  }),
  sys({
    id: "slimwall-25x50",
    name: "Madio Slimwall 25x50",
    tagline: "25 × 50 mm Slim Glass Partition",
    family: "glass-partitions",
    description:
      "A slim 25 × 50 mm profile that takes 6 to 12 mm toughened glass. The frame reads as a thin line, for homes, studios and shopfronts where the partition should not divide the room visually.",
    specRows: [
      row("Profile", "25 × 50 mm"),
      row("Glazing", "Single glass"),
      row("Glass Type", "6 – 12 mm toughened"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["25 × 50 mm profile", "6 – 12 mm toughened glass"],
    specs: { glassThickness: "6 – 12 mm toughened" },
    visualAlt: "Slim-framed glass partition at mezzanine level",
  }),
  sys({
    id: "grandwall-100",
    name: "Madio Grandwall 100",
    tagline: "100 mm Single Glass Partition",
    family: "glass-partitions",
    description:
      "A 100 mm heavy-duty profile for tall or busy partitions, with one pane of 6 to 12 mm toughened glass.",
    specRows: [
      row("System depth", "100 mm"),
      row("Glazing", "Single glass"),
      row("Glass Type", "6 – 12 mm toughened"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["100 mm heavy-duty profile", "6 – 12 mm toughened glass"],
    specs: { glassThickness: "6 – 12 mm toughened" },
    visualAlt: "Workspace behind a full-height glass partition",
  }),
  sys({
    id: "grandwall-100-dg",
    name: "Madio Grandwall 100 DG",
    tagline: "100 mm Double Glass Partition",
    family: "glass-partitions",
    description:
      "The Grandwall 100 profile with two panes of 6 to 12 mm toughened glass, for boardrooms and full-height walls that need the most substantial frame in the range.",
    specRows: [
      row("System depth", "100 mm"),
      row("Glazing", "Double glass"),
      row("Glass Type", "6 – 12 mm toughened"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["100 mm heavy-duty profile", "Two panes, 6 – 12 mm toughened"],
    specs: { glassThickness: "6 – 12 mm toughened" },
    visualAlt: "Meeting room enclosed by a gridded black-framed glass partition",
  }),
  sys({
    id: "ultraslim-16x25",
    name: "Madio Ultraslim 16x25",
    tagline: "16 × 25 mm Slim Glass Partition",
    family: "glass-partitions",
    description:
      "The slimmest partition profile in the range, 16 × 25 mm, with 6 to 12 mm toughened glass. From a few steps away only the glass is visible.",
    specRows: [
      row("Profile", "16 × 25 mm"),
      row("Glazing", "Single glass"),
      row("Glass Type", "6 – 12 mm toughened"),
      row("Finish", "Powder coated"),
      row("Warranty", DW_WARRANTY),
    ],
    highlights: ["16 × 25 mm profile", "6 – 12 mm toughened glass"],
    specs: { glassThickness: "6 – 12 mm toughened" },
    visualAlt: "Frosted glass partition with an ultra-slim frame",
  }),
];

export const systemsInFamily = (f: DWFamily) => dwSystems.filter((s) => s.family === f);
/** Window and door systems (everything except interior glass partitions). */
export const dwOpeningSystems = dwSystems.filter((s) => s.family !== "glass-partitions");

// --------------- Overview page content (real, client-supplied data) ---------------

export const materialComparison = [
  { parameter: "Durability", aluminium: "Long life; resists rust and corrosion", wood: "15–25 years; prone to rot, termites", upvc: "20–30 years; yellows and warps" },
  { parameter: "Maintenance", aluminium: "Near-zero; wipe-clean finish", wood: "High; regular sanding, sealing, painting", upvc: "Low initially; non-repairable damage" },
  { parameter: "Strength-to-Weight", aluminium: "Superior; enables slim profiles and large spans", wood: "Heavy; limits maximum panel sizes", upvc: "Requires steel reinforcement for strength" },
  { parameter: "Design Flexibility", aluminium: "A wide range of profiles, finishes and colour options", wood: "Limited to paint or stain colours", upvc: "Limited colour options; cannot be repainted" },
  { parameter: "Thermal Performance", aluminium: "Good insulation; comfort depends on the glass chosen", wood: "Natural insulator but degrades with age", upvc: "Good insulation; weakens at weld joints" },
  { parameter: "Fire Resistance", aluminium: "Naturally non-combustible", wood: "Combustible; fire hazard", upvc: "Self-extinguishing but releases toxic gases" },
  { parameter: "Sustainability", aluminium: "Recyclable", wood: "Renewable but often unsustainably sourced", upvc: "Non-biodegradable; difficult to recycle" },
  { parameter: "Max Span Capability", aluminium: "Shutters up to 6000 mm high with slim sightlines", wood: "Limited by structural weight", upvc: "Limited; requires thick profiles for rigidity" },
  { parameter: "Aesthetic Profile", aluminium: "Ultra-slim sightlines (17–25 mm interlock)", wood: "Bulky frames reduce glass area", upvc: "Wider frames compromise views" },
];

export const windowDoorTypologies = [
  { configuration: "2-Track Sliding", application: "Standard residential openings; balconies" },
  { configuration: "3-Track Sliding", application: "Wide openings; living rooms; commercial facades" },
  { configuration: "Casement (Openable)", application: "Bedrooms; bathrooms; ventilation-priority areas" },
  { configuration: "Fixed Glazing", application: "Picture windows; feature walls" },
  { configuration: "Combination Systems", application: "Mixed sliding + fixed for architectural flexibility" },
  { configuration: "Pleated Net Integration", application: "Insect protection without compromising aesthetics" },
];

export const aluminiumAdvantages = [
  { advantage: "Affordability", description: "Competitive pricing with superior long-term value; minimal maintenance costs over decades" },
  { advantage: "Durability", description: "Resists rust and corrosion, and does not fade, warp or peel, so frames keep their look and strength" },
  { advantage: "Easy Maintenance", description: "Wipe-clean surfaces; no painting, staining or sealing needed" },
  { advantage: "Design Versatility", description: "A wide range of profiles, sizes, finishes and colour options for contemporary and traditional interiors" },
  { advantage: "Thermal Comfort", description: "Engineered for good insulation; with the right glass, interiors stay comfortable in every season" },
  { advantage: "Fire Safety", description: "Aluminium is naturally non-combustible" },
  { advantage: "Security", description: "Inherent strength allows for multi-point locking systems; superior resistance to forced entry" },
  { advantage: "Acoustic Comfort", description: "With specially chosen glass and good sealing, outside noise is reduced for a quieter room" },
];

// Process step 2 reworded from the PDF's "Precision Manufacturing" — Madio does
// not manufacture in-house (see correction note at top of file).
export const madioProcess = [
  {
    step: 1,
    title: "Design & Consulting",
    tagline: "Your vision, our expertise.",
    bullets: [
      "Dedicated design consultation with experienced fenestration specialists",
      "Site assessment and precise measurement services",
      "System recommendation based on architectural requirements, orientation, and climate",
      "3D visualisation and technical drawings for project approval",
      "Budget planning and value engineering support",
    ],
  },
  {
    step: 2,
    title: "Precision Engineering",
    tagline: "Where engineering meets artistry.",
    bullets: [
      "Made by our production partner in a 1,00,000 sq ft facility with advanced, high-capacity machinery",
      "In-house powder coating for a consistent finish",
      "ISO 9001:2015 certified quality processes",
      "Premium-grade hardware that undergoes strict testing",
      "Every window and door made to the project's measured sizes",
    ],
  },
  {
    step: 3,
    title: "Expert Installation",
    tagline: "Precision delivered to your doorstep.",
    bullets: [
      "Specialist-trained installation teams with precision tooling",
      "Strict adherence to Madio's installation protocols",
      "Weather-sealing, alignment, and hardware calibration",
      "Site cleanliness and protection of surrounding finishes",
      "Post-installation quality audit and sign-off",
    ],
  },
  {
    step: 4,
    title: "After-Sales Support",
    tagline: "Our relationship begins at installation.",
    bullets: [
      "Warranty coverage confirmed and documented per system at handover",
      "Dedicated support helpline for service requests",
      "Annual maintenance guidance and care documentation",
      "Hardware replacement and adjustment services",
      "Ongoing technical support from the Madio team",
    ],
  },
];

// Range-wide figures, all from the current catalogue (Dec 2026). Claims the
// catalogue doesn't make (acoustic dB, thermal break, alloy temper, coating
// certification, hardware origin) were taken out on the owner's instruction
// that nothing inaccurate stays on the site.
export const performanceStandards = [
  { standard: "Wind Load Capacity", specification: "0.8 – 3.8 kPa, by system" },
  { standard: "Interlock Sightline", specification: "17 – 25 mm" },
  { standard: "Glass Thickness", specification: "4 – 38 mm, by system" },
  { standard: "Largest Shutter", specification: "6000 × 3500 mm (Imperial Slim)" },
  { standard: "Roller Capacity", specification: "Up to 500 kg" },
  { standard: "Locking", specification: "Single or multi-point; top & bottom multi locking on slim systems" },
  { standard: "Weather Sealing", specification: "Sealing against water leakage; engineered for strong winds" },
  { standard: "Production", specification: "ISO 9001:2015 certified; in-house powder coating" },
  { standard: "Warranty", specification: `${DW_WARRANTY} per system` },
];

// --------------- Brand brief content ---------------
// Brand values and lead messages come from the client's brand brief
// (2026-11). Copy below only restates facts that already exist in this file
// (catalogue data) — no new specs, product names or testimonials.

export const dwPillars = [
  {
    title: "Precision Engineering",
    body:
      "Every system is made to the measured opening, with premium-grade hardware that undergoes strict testing, multi-point locking and sealing against water leakage.",
  },
  {
    title: "Minimalist Aesthetics",
    body:
      "Ultra-slim profiles, with interlock sightlines as narrow as 17 mm and frames that can be hidden in the walls, give the glass the room. Frames recede so that light, view and architecture lead.",
  },
  {
    title: "Built to Last",
    body:
      `Aluminium resists rust and corrosion and does not fade, warp or peel, and every system carries a ${DW_WARRANTY} warranty. Luxury that is built to last decades, not seasons.`,
  },
];

// Derived from dwSystems so the figures can never drift from the spec data.
const mmValues = (pick: (s: DWSystem) => string | undefined) =>
  dwSystems.map((s) => parseFloat(pick(s) ?? "")).filter((n) => !Number.isNaN(n));
const interlockValues = mmValues((s) => s.specs.interlock);
export const dwMinInterlock = `${Math.min(...interlockValues)} mm`;
export const dwMaxHeight = `${Math.max(...mmValues((s) => s.specs.maxHeight))} mm`;

export const dwPerformanceHighlights = [
  {
    title: "Wind Load",
    figure: "Up to 3.8 kPa",
    body: "Each system carries its own wind load rating, from 0.8 kPa for compact windows to 3.8 kPa on the Imperial Slim, so taller and more exposed openings get a stronger system.",
  },
  {
    title: "Sightline",
    figure: `From ${dwMinInterlock}`,
    body: "Interlock sightlines from 17 mm, and concealed-frame versions where the frame disappears into the walls.",
  },
  {
    title: "Scale",
    figure: `Up to ${dwMaxHeight}`,
    body: "Shutters up to 6000 mm high and 3500 mm wide on rollers rated up to 500 kg, with 20 – 38 mm glass.",
  },
];

// --------------- Helpers ---------------

export const getCategoryMeta = (id: string): DWCategoryMeta | undefined =>
  dwCategories.find((c) => c.id === id);

export const getSystemById = (id: string): DWSystem | undefined =>
  dwSystems.find((s) => s.id === id);

// "System Comparison At A Glance" — built directly from dwSystems so the
// table can never drift from the per-system spec data above.
export interface DWComparisonRow {
  id: string;
  system: string;
  maxHeight: string;
  maxWidth: string;
  loadCapacity: string;
  glass: string;
  interlock: string;
  locking: string;
  windLoad: string;
  net: string;
}

const DASH = "—";

export const getSystemComparison = (): DWComparisonRow[] =>
  dwOpeningSystems.map((s) => ({
    id: s.id,
    system: s.name,
    maxHeight: s.specs.maxHeight ?? DASH,
    maxWidth: s.specs.maxWidth ?? DASH,
    loadCapacity: s.specs.loadCapacity ?? DASH,
    glass: s.specs.glassThickness ?? DASH,
    interlock: s.specs.interlock ?? DASH,
    locking: s.specs.lockingSystem ?? DASH,
    windLoad: s.specs.windLoad ?? DASH,
    net: s.specs.netOption ?? DASH,
  }));
