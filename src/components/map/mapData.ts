// Shared data helpers for the Madio Architectural Plasters (MAP) pages.
// Everything here is derived from src/data/collections.ts, the material
// families and the 2026 brochure; nothing is invented.
import { collectionsData, type Collection } from "../../data/collections";
import mineralStudy from "../../assets/map-textures/silcol.webp";
import { familyByCollection, materialFamilies, type MaterialFamily } from "../../data/materialFamilies";

export const MAP_BASE = "/map";
export const MAP_NAME = "Madio Architectural Plasters (MAP)";
export const MAP_QUOTE = "/contact?source=map";
export const collectionPath = (id: string) => `${MAP_BASE}/products/${id}`;
export const quotePath = (id?: string) => (id ? `${MAP_QUOTE}&collection=${id}` : MAP_QUOTE);

// Placeholder values ("TODO" or empty) in the data stay off the page.
export const hasValue = (v: string | undefined) =>
  !!v && v.trim() !== "" && v.trim().toLowerCase() !== "todo";

// Hand-picked editorial photos, one per page/section. They are kept out of the
// per-finish photo slots below so no photo appears twice across the MAP pages.
const editorialModules = import.meta.glob<string>(
  [
    "../../assets/products/cimento/8.jpg",
    "../../assets/products/cimento/10.jpg",
    "../../assets/products/exterior-stucco/4.jpeg",
    "../../assets/products/exterior-stucco/3.jpeg",
    "../../assets/products/marbre/11.jpg",
    "../../assets/products/2d-metallics/9.jpg",
    "../../assets/products/matt-decor/8.jpg",
  ],
  { eager: true, import: "default" }
);
const ed = (path: string) => editorialModules[`../../assets/products/${path}`];

export const editorial = {
  landingHero: ed("cimento/8.jpg"),
  aboutHero: ed("exterior-stucco/4.jpeg"),
  family: {
    lime: ed("marbre/11.jpg"),
    microcement: ed("cimento/10.jpg"),
    mineral: mineralStudy, // texture study until Silcol is photographed
    metallic: ed("2d-metallics/9.jpg"),
    decorative: ed("matt-decor/8.jpg"),
    facade: ed("exterior-stucco/3.jpeg"),
  } satisfies Record<MaterialFamily, string | undefined>,
};

// Every licensed product photo, grouped by finish. Folder names match the
// collection ids except 2D Metallics.
const photoModules = import.meta.glob<string>("../../assets/products/*/*.{jpg,jpeg,JPG}", {
  eager: true,
  import: "default",
});
const folderToId: Record<string, string> = { "2d-metallics": "metallics-2d" };
const reserved = new Set(Object.values(editorialModules));

// Left out: too small to print sharp, or styled in a way that hides the finish.
const SKIP = /\/(marbre\/(1|3|4)|2d-metallics\/(1|10)|oyster\/(3|5)|texture-bubbles\/(1|3|5|7)|pearl-burst\/APB-0(2|3)|matt-decor\/(2|7))\.jpe?g$/i;

const byFinish: Record<string, string[]> = {};
for (const [path, url] of Object.entries(photoModules).sort(([a], [b]) =>
  a.localeCompare(b, undefined, { numeric: true })
)) {
  if (reserved.has(url) || SKIP.test(path)) continue;
  const folder = path.split("/").slice(-2)[0];
  const id = folderToId[folder] ?? folder;
  (byFinish[id] ??= []).push(url);
}

/** Photos of one finish: [main, texture close-up, ...the rest]. A finish still waiting for photos returns its texture study. */
export function finishPhotos(c: Collection): string[] {
  if (c.photoPending) return [c.image];
  const rest = (byFinish[c.id] ?? []).filter((u) => u !== c.image && u !== c.textureImage);
  return [c.image, c.textureImage, ...rest];
}

/**
 * Which photo a page uses for a finish, so each page shows a different view:
 * 0 products index + finish page, 1 texture close-up, 2 MAP landing,
 * 3 colour library, 4+ texture gallery wall.
 */
export function finishPhoto(c: Collection, slot: number): string {
  const photos = finishPhotos(c);
  return photos[slot] ?? photos[slot % photos.length];
}

/** Gallery wall: photos beyond the ones used on other pages. */
export const galleryPhotos = (c: Collection) => finishPhotos(c).slice(4);

// Where each finish is meant to go, from the finish descriptions, the brochure
// and the build-up it is supplied with (an exterior primer or an exterior
// protective coat means it is made for outdoor walls). No entry: ask us.
export type Placement = "Interior walls" | "Exterior & facade" | "Floors" | "Wet areas" | "Ceilings" | "Furniture" | "Accent walls";
export const PLACEMENTS: Placement[] = ["Interior walls", "Accent walls", "Floors", "Wet areas", "Exterior & facade", "Ceilings", "Furniture"];
export const placements: Record<string, Placement[]> = {
  cimento: ["Interior walls", "Floors", "Wet areas"],
  earthcrete: ["Interior walls", "Floors", "Wet areas", "Ceilings", "Furniture", "Exterior & facade"],
  "aar-coat": ["Interior walls", "Exterior & facade"],
  "exterior-stucco": ["Exterior & facade", "Interior walls"],
  "metallics-2d": ["Accent walls"],
  oyster: ["Interior walls", "Accent walls"],
  "pearl-polo": ["Accent walls"],
  "pearl-dazzle-dunes": ["Accent walls"],
  "pearl-glitter": ["Accent walls"],
  marbre: ["Interior walls", "Ceilings"],
  marmarino: ["Interior walls"],
  "modera-lime": ["Interior walls"],
  "moon-dust": ["Interior walls"],
  "texture-bubbles": ["Interior walls"],
  "matt-decor": ["Interior walls", "Exterior & facade"],
  "pearl-burst": ["Accent walls"],
  limewash: ["Interior walls"],
  silcol: ["Interior walls", "Exterior & facade"],
  tattva: ["Exterior & facade"],
  gravon: ["Exterior & facade"],
};

export const familyOf = (c: Collection) =>
  materialFamilies.find((f) => f.id === familyByCollection[c.id]);

export const finishesInFamily = (family: MaterialFamily) =>
  collectionsData.filter((c) => familyByCollection[c.id] === family);

/** Same-family finishes first, then neighbours in the range. */
export function relatedFinishes(c: Collection, count = 3): Collection[] {
  const same = collectionsData.filter((x) => x.id !== c.id && familyByCollection[x.id] === familyByCollection[c.id]);
  const i = collectionsData.findIndex((x) => x.id === c.id);
  const others = collectionsData
    .map((_, k) => collectionsData[(i + k + 1) % collectionsData.length])
    .filter((x) => x.id !== c.id && !same.includes(x));
  return [...same, ...others].slice(0, count);
}

export { collectionsData, materialFamilies };
export type { Collection, MaterialFamily };
