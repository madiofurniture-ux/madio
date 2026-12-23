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
    id: "lime",
    label: "Lime Plasters",
    blurb:
      "Breathable lime finishes worked by hand, from soft, cloudy limewash to polished, stone-like Marmarino and Venetian plaster.",
  },
  {
    id: "microcement",
    label: "Microcement",
    blurb:
      "Joint-free, continuous surfaces for walls, floors and wet areas, thin enough to go over existing tiles on a renovation.",
  },
  {
    id: "mineral",
    label: "Mineral & Stone",
    blurb:
      "Natural stone granules in a grainy, cut-stone texture that works on interior and exterior walls.",
  },
  {
    id: "metallic",
    label: "Metallics & Pearl",
    blurb:
      "Pearl and mica finishes that catch daylight and warm lighting, for foyers, feature walls and accents.",
  },
  {
    id: "decorative",
    label: "Decorative Textures",
    blurb:
      "Interior textures from fine sand to soft bubbled and colour-washed matt surfaces.",
  },
  {
    id: "facade",
    label: "Facade Finishes",
    blurb:
      "Exterior textured plaster made to take heavy monsoons, direct sun and city dust.",
  },
];

// Which family each MAP collection (by its id in collections.ts) belongs to.
export const familyByCollection: Record<string, MaterialFamily> = {
  "aar-coat": "lime",
  marbre: "lime",
  limewash: "lime",
  marmarino: "lime",
  "urban-plast": "lime",
  cimento: "microcement",
  earthcrete: "microcement",
  silcol: "mineral",
  "metallics-2d": "metallic",
  "pearl-burst": "metallic",
  oyster: "decorative",
  "texture-bubbles": "decorative",
  "matt-decor": "decorative",
  "exterior-stucco": "facade",
};
