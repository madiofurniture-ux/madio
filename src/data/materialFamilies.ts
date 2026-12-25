// MAP finishes grouped by what they are made of, so visitors (and search /
// AI engines) can browse the range by material: lime, microcement, mineral,
// metallic, decorative and facade. Used by the Texture Gallery.

export type MaterialFamily =
  | "lime"
  | "microcement"
  | "mineral"
  | "metallic"
  | "decorative"
  | "facade";

export interface MaterialFamilyInfo {
  id: MaterialFamily;
  label: string;
  blurb: string;
}

export const materialFamilies: MaterialFamilyInfo[] = [
  {
    id: "microcement",
    label: "Microcement",
    blurb: "Joint-free concrete surfaces for walls, floors and wet areas, thin enough to go over existing tiles.",
  },
  {
    id: "lime",
    label: "Lime Plasters",
    blurb: "Breathable lime worked by hand, from cloudy limewash to polished Venetian plaster and lime concrete.",
  },
  {
    id: "mineral",
    label: "Mineral & Stone",
    blurb: "Natural granules and fine aggregates in cut-stone, micro-granite and sprayed earth textures.",
  },
  {
    id: "facade",
    label: "Facade Finishes",
    blurb: "Exterior stucco, trowelled plaster and stamped stone effects, closed with a protective coat.",
  },
  {
    id: "metallic",
    label: "Metallics & Pearl",
    blurb: "Pearl, mica and metallic coats over a tinted base, for foyers, feature walls and niches.",
  },
  {
    id: "decorative",
    label: "Decorative Textures",
    blurb: "Soft relief and colour-washed matt surfaces for calm interior walls.",
  },
];

// Which family each MAP collection (by its id in collections.ts) belongs to.
export const familyByCollection: Record<string, MaterialFamily> = {
  cimento: "microcement",
  earthcrete: "microcement",
  "aar-coat": "lime",
  marbre: "lime",
  marmarino: "lime",
  "modera-lime": "lime",
  limewash: "lime",
  "moon-dust": "lime",
  "urban-plast": "lime",
  silcol: "mineral",
  tattva: "mineral",
  "terra-naturale": "mineral",
  "exterior-stucco": "facade",
  gravon: "facade",
  "sculp-paste": "facade",
  oyster: "metallic",
  "pearl-polo": "metallic",
  "pearl-dazzle-dunes": "metallic",
  "metallics-2d": "metallic",
  "pearl-burst": "metallic",
  "pearl-glitter": "metallic",
  "texture-bubbles": "decorative",
  "matt-decor": "decorative",
};
