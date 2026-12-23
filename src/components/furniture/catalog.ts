// Shared Furniture helpers for the landing, category and product pages.
// Everything here is derived from src/data/furniture.ts at build time, so
// counts, materials and options shown on the site are always what the
// catalogue actually holds — nothing is typed in by hand.

import {
  furnitureCategories,
  getProductsByCategory,
  type FurnitureCategoryMeta,
  type FurnitureProduct,
  type FurnitureProductSpec,
} from "../../data/furniture";

/** The Furniture division landing (the group home now lives at "/"). */
export const FURNITURE_HOME = "/furniture";

export const categoryPath = (id: string) => `${FURNITURE_HOME}/${id}`;
export const productPath = (p: Pick<FurnitureProduct, "category" | "id">) => `${FURNITURE_HOME}/${p.category}/${p.id}`;

/**
 * Products a visitor may see in a category. A category pulled back from the
 * static catalogue (isPopulated false, e.g. Bar Chairs with branded source
 * images) only shows client-uploaded photos. Sorted most recently uploaded
 * first; products with no photo timestamp go last.
 */
export function visibleProducts(cat: FurnitureCategoryMeta): FurnitureProduct[] {
  const all = getProductsByCategory(cat.id);
  return (cat.isPopulated ? all : all.filter((p) => p.isClientUploaded))
    .slice()
    .sort((a, b) => {
      if (!a.createdAt && !b.createdAt) return 0;
      if (!a.createdAt) return 1;
      if (!b.createdAt) return -1;
      return a.createdAt < b.createdAt ? 1 : a.createdAt > b.createdAt ? -1 : 0;
    });
}

export const withPhoto = (list: FurnitureProduct[]) => list.filter((p) => p.images.length > 0);

/** First real photo for a category, or undefined (placeholder tile). */
export const categoryThumbnail = (cat: FurnitureCategoryMeta): string | undefined =>
  withPhoto(visibleProducts(cat))[0]?.images[0];

export const getCategory = (id: string) => furnitureCategories.find((c) => c.id === id);

// Singular nouns for product titles when a piece has no name yet (name = code).
const SINGULAR: Record<string, string> = {
  beds: "Bed",
  "bedside-tables": "Bedside Table",
  "bar-chairs": "Bar Chair",
  daybeds: "Daybed",
  "office-furniture-sofa": "Office & Sofa Piece",
  outdoor: "Outdoor Piece",
  mirrors: "Mirror",
  "wall-art": "Wall Art",
  clocks: "Wall Clock",
  "coffee-cafe-tables": "Table",
};

export const hasName = (p: FurnitureProduct) => p.name.trim() !== "" && p.name !== p.sku;

/** Readable name: the product's own name, or "<Category noun> <code>". */
export function productTitle(p: FurnitureProduct): string {
  if (hasName(p)) return p.name;
  const noun = SINGULAR[p.category] ?? getCategory(p.category)?.name;
  return noun ? `${noun} ${p.sku}` : p.sku;
}

// ---------------- Spec text clean-up (display only) ----------------
// The catalogue text was extracted from supplier PDFs and still carries PDF
// ligatures, curly quotes and trailing colons. Cleaned at display time; the
// underlying words are unchanged.
export function cleanSpecText(v: string): string {
  return v
    .replace(/\uFB00/g, "ff")
    .replace(/\uFB01/g, "fi")
    .replace(/\uFB02/g, "fl")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/\bmarbel\b/gi, (m) => (m[0] === "M" ? "Marble" : "marble"))
    .replace(/\b[A-Z]:\s*"\s+(?=[A-Z]:)/g, "") // empty "D: \"" left by the PDF
    .replace(/(\d)\s+"/g, '$1"')
    .replace(/\s{2,}/g, " ")
    .replace(/[\s:;,]+$/, "")
    .trim();
}

const hasValue = (v: string | undefined): v is string =>
  !!v && cleanSpecText(v) !== "" && cleanSpecText(v).toLowerCase() !== "todo";

const SPEC_LABELS: Record<keyof FurnitureProductSpec, string> = {
  material: "Material",
  construction: "Construction",
  finish: "Finish",
  upholstery: "Upholstery",
  dimensions: "Dimensions",
  seatingHeight: "Seat height",
  tableTop: "Table top",
  warranty: "Warranty",
  customizations: "Options & features",
};

/** Spec rows with real values only, in a fixed, readable order. */
export function specRows(p: FurnitureProduct): { label: string; value: string }[] {
  return (Object.keys(SPEC_LABELS) as (keyof FurnitureProductSpec)[])
    .map((k) => [k, (p.specs as Record<string, string | undefined>)[k]] as const)
    .filter(([, v]) => hasValue(v))
    .map(([k, v]) => ({ label: SPEC_LABELS[k], value: cleanSpecText(v as string) }));
}

// ---------------- Material families (filters + landing) ----------------
// Keyword families over specs.material / construction. A product can belong
// to several (e.g. "Metal base & marble top" is Metal and Marble).
export interface MaterialFamily {
  key: string;
  label: string;
  test: RegExp;
}

export const MATERIAL_FAMILIES: MaterialFamily[] = [
  { key: "wood", label: "Wood", test: /wood(?!\s+(texture|finish))|acacia|teak|\bmdf\b|\bcane\b/i },
  { key: "marble", label: "Marble", test: /marb(le|el)/i },
  { key: "metal", label: "Metal", test: /metal|\bms\b|\bss\b|\bs s\b|steel|\biron\b|alumin/i },
  { key: "brass", label: "Brass", test: /brass/i },
  { key: "leather", label: "Leather", test: /leather|\bpu\b/i },
  { key: "fabric", label: "Fabric", test: /fabric|upholster/i },
  { key: "mesh", label: "Mesh", test: /\bmesh\b/i },
  { key: "rope", label: "Rope", test: /\brope\b/i },
];

const materialText = (p: FurnitureProduct) =>
  [p.specs.material, p.specs.construction, p.specs.upholstery].filter(Boolean).join(" ");

export const familiesOf = (p: FurnitureProduct): string[] =>
  MATERIAL_FAMILIES.filter((f) => f.test.test(materialText(p))).map((f) => f.key);

/** Families present on at least `min` products of the list, most common first. */
export function familiesIn(list: FurnitureProduct[], min = 2): { family: MaterialFamily; count: number }[] {
  return MATERIAL_FAMILIES.map((family) => ({
    family,
    count: list.filter((p) => familiesOf(p).includes(family.key)).length,
  }))
    .filter((x) => x.count >= min)
    .sort((a, b) => b.count - a.count);
}

/** Named product types that repeat (e.g. "Executive Desk"), for a Type filter. */
export function typesIn(list: FurnitureProduct[], min = 2): { name: string; count: number }[] {
  const counts = new Map<string, number>();
  for (const p of list) if (hasName(p)) counts.set(p.name.trim(), (counts.get(p.name.trim()) ?? 0) + 1);
  return [...counts.entries()]
    .filter(([, n]) => n >= min)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count);
}

export const formatCount = (n: number, noun = "piece") => `${n} ${noun}${n === 1 ? "" : "s"}`;
