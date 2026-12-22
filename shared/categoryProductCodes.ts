// Baseline product-code numbering, per category — same structure for both
// verticals, numbering always resets to 001 per category.
//
// Furniture: derived from the existing PDF-sourced catalogue in
// src/data/furniture.ts (e.g. Beds already runs MFB-001…MFB-052). New
// client-uploaded photos continue that SAME numbering — the first uploaded
// Beds photo becomes MFB-053 — rather than starting a separate sequence. If
// the static catalogue's SKU range ever grows, update baselineMax to match.
//
// Doors & Windows: no pre-existing numbered catalogue to continue (unlike
// Furniture's PDF-sourced ranges), so every category starts at baselineMax 0
// — the first photo uploaded to any D&W category becomes ...-001.
import type { FurnitureCategoryId } from "./furnitureCategories.js";
import type { DoorsWindowsCategoryId } from "./doorsWindowsCategories.js";

export interface CategoryProductCodeConfig {
  prefix: string;
  baselineMax: number;
}

export const categoryProductCodeConfig: Record<FurnitureCategoryId, CategoryProductCodeConfig> = {
  beds: { prefix: "MFB", baselineMax: 52 },
  "bedside-tables": { prefix: "MFBS", baselineMax: 28 },
  "bar-chairs": { prefix: "MFBC", baselineMax: 24 },
  "coffee-cafe-tables": { prefix: "MFCT", baselineMax: 35 },
  daybeds: { prefix: "MFDB", baselineMax: 12 },
  "office-furniture-sofa": { prefix: "MFO", baselineMax: 52 },
  outdoor: { prefix: "MFOUT", baselineMax: 28 },
  mirrors: { prefix: "MFM", baselineMax: 39 },
  "wall-art": { prefix: "MFWA", baselineMax: 161 },
  clocks: { prefix: "MFCL", baselineMax: 49 },
};

export const doorsWindowsProductCodeConfig: Record<DoorsWindowsCategoryId, CategoryProductCodeConfig> = {
  "imperial-slim": { prefix: "MDW-IS", baselineMax: 0 },
  "imperial-slim-concealed": { prefix: "MDW-ISC", baselineMax: 0 },
  "imperial-slim-side-concealed": { prefix: "MDW-ISS", baselineMax: 0 },
  "vista-slim": { prefix: "MDW-VS", baselineMax: 0 },
  "elite-gulf": { prefix: "MDW-EG", baselineMax: 0 },
  "ultra-slim": { prefix: "MDW-US", baselineMax: 0 },
  "retro-gulf": { prefix: "MDW-RG", baselineMax: 0 },
  "eco-gulf": { prefix: "MDW-ECG", baselineMax: 0 },
  "bifold": { prefix: "MDW-BF", baselineMax: 0 },
  "casement-door-50": { prefix: "MDW-CD50", baselineMax: 0 },
  "casement-window-40": { prefix: "MDW-CW40", baselineMax: 0 },
  "division-82": { prefix: "MDW-D82", baselineMax: 0 },
  "division-82-dg": { prefix: "MDW-D82DG", baselineMax: 0 },
  "division-85": { prefix: "MDW-D85", baselineMax: 0 },
  "division-85-dg": { prefix: "MDW-D85DG", baselineMax: 0 },
  "slimwall-25x50": { prefix: "MDW-SW", baselineMax: 0 },
  "grandwall-100": { prefix: "MDW-GW", baselineMax: 0 },
  "grandwall-100-dg": { prefix: "MDW-GWDG", baselineMax: 0 },
  "ultraslim-16x25": { prefix: "MDW-US16", baselineMax: 0 },
  "metal-ceiling-systems": { prefix: "MDW-MC", baselineMax: 0 },
  "balcony-railing-system": { prefix: "MDW-BR", baselineMax: 0 },
  "modular-partition-facade": { prefix: "MDW-PF", baselineMax: 0 },
  "motorised-integrated-blinds": { prefix: "MDW-MB", baselineMax: 0 },
};

// "MFB-053" + prefix "MFB" -> 53. Returns null for anything that doesn't
// match (missing context on an older/legacy asset, wrong prefix, etc.) so
// callers can safely ignore it when computing the next number.
export function parseProductCodeNumber(prefix: string, code: string | undefined): number | null {
  if (!code) return null;
  const match = code.match(new RegExp(`^${prefix}-(\\d+)$`));
  if (!match) return null;
  return parseInt(match[1], 10);
}

export function formatProductCode(prefix: string, num: number): string {
  return `${prefix}-${String(num).padStart(3, "0")}`;
}

// resolveProductCodeScope (static-categories lookup) lives in
// api-lib/productCodeScope.ts, not here — it needs to fall back to Cloudinary-
// stored dynamic (admin-created) categories for categories this static
// config doesn't know about, which means importing api-lib/dynamicCategories.ts
// (Node-only: process.env, fetch to the Cloudinary Admin API). This file
// stays framework-agnostic on purpose — it's imported by frontend code too
// (indirectly, nothing here currently is, but the sibling shared/*.ts files
// this one imports are) — so nothing Node-only belongs in it.
