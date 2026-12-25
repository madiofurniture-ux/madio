// How each MAP finish is built, coat by coat. Coverage is the planning figure
// for all the coats stated (square feet per kg or litre, the low end of the
// range), taken from the material sheet MADIO orders from. Everything else is
// arithmetic on that figure. No test values are stated here: none are held yet.

export type CoatRole = "Primer" | "Base" | "Reinforcement" | "Finish" | "Tone" | "Between coats" | "Protection";

export interface Coat {
  role: CoatRole;
  name: string;
  coats: string;
  /** Square feet covered by one unit, for all the coats stated. */
  sqft?: number;
  unit?: "kg" | "L";
}

export interface BuildUp {
  id: string;
  label: string;
  /** What this version is for, or how it looks. */
  note?: string;
  /** Final sheen, only where the topcoat does not settle it (see sheenOf). */
  sheen?: string;
  coats: Coat[];
}

export interface FinishSystem {
  buildUps: BuildUp[];
  steps?: string[];
  /** Named looks within the finish and how each is reached. */
  looks?: { name: string; how: string }[];
  care?: string[];
}

const puMatt: Coat = { role: "Protection", name: "Clear PU coat, matt", coats: "1 coat", sqft: 150, unit: "L" };
const puGloss: Coat = { role: "Protection", name: "Clear PU coat, gloss", coats: "1 coat", sqft: 150, unit: "L" };
const sealGloss: Coat = { role: "Protection", name: "Clear protective coat, gloss", coats: "1 coat", sqft: 125, unit: "L" };
const sealMatt: Coat = { role: "Protection", name: "Clear protective coat, matt", coats: "1 coat", sqft: 125, unit: "L" };
const quartzFine: Coat = { role: "Base", name: "Quartz base coat, fine", coats: "1 coat", sqft: 80, unit: "L" };
const pearlBase: Coat = { role: "Base", name: "Tinted base coat", coats: "2 coats", sqft: 80, unit: "L" };
const extPrimer: Coat = { role: "Primer", name: "Exterior primer", coats: "1 coat", sqft: 100, unit: "L" };
const limeBase: Coat = { role: "Base", name: "Limewash base coat", coats: "1 coat", sqft: 90, unit: "L" };
const finish = (name: string, coats: string, sqft: number, unit: "kg" | "L" = "kg"): Coat => ({
  role: "Finish",
  name,
  coats,
  sqft,
  unit,
});
const cimentoWash: Coat = { role: "Tone", name: "Matt Decor colour wash", coats: "1 coat", sqft: 130, unit: "kg" };

export const mapSystems: Record<string, FinishSystem> = {
  cimento: {
    buildUps: [
      {
        id: "smooth",
        label: "Smooth base",
        note: "Concrete slab and plain concrete looks",
        coats: [finish("Cimento, smooth", "2 coats", 6), cimentoWash, puMatt],
      },
      {
        id: "semi-smooth",
        label: "Semi-smooth base",
        note: "Travertine, rusted and deep concrete looks",
        coats: [finish("Cimento, semi-smooth", "2 coats", 7), cimentoWash, puMatt],
      },
    ],
    looks: [
      { name: "Concrete slab", how: "Smooth base, AMD-16" },
      { name: "Plain concrete", how: "Smooth base, AMD-37" },
      { name: "Travertine", how: "Semi-smooth base, AMD-50 with copper" },
      { name: "Rusted concrete", how: "Semi-smooth base, AMD-51" },
      { name: "Deep concrete", how: "Semi-smooth base, AMD-52" },
    ],
  },
  earthcrete: {
    buildUps: [
      {
        id: "walls",
        label: "Walls",
        note: "0.5 to 1 mm, smooth or micro-rough",
        coats: [quartzFine, finish("EarthCrete microcement", "2 coats", 5), puMatt],
      },
      {
        id: "floors",
        label: "Floors",
        note: "4 to 5 mm, reinforced",
        coats: [
          { role: "Primer", name: "Two-part epoxy primer with sand broadcast", coats: "1 coat", sqft: 50, unit: "kg" },
          { role: "Reinforcement", name: "Fibre mesh, embedded in the base coat", coats: "1 layer" },
          { role: "Base", name: "Floor base coat", coats: "2 coats", sqft: 4, unit: "kg" },
          finish("EarthCrete microcement", "2 coats", 5),
          { role: "Between coats", name: "Floor polymer, after every layer", coats: "4 coats", sqft: 45, unit: "L" },
          { role: "Protection", name: "Two-part PU sealer, matt or gloss", coats: "3 coats", sqft: 53, unit: "kg" },
        ],
      },
    ],
    steps: [
      "Check that the floor is sound, dry and level. On existing tiles, sand off the glaze and fill the joints with epoxy putty.",
      "Roll on the epoxy primer and broadcast sand over it while wet, then sweep off the excess.",
      "Lay the fibre mesh and trowel the first base coat over it. Sand, then roll on floor polymer.",
      "Trowel the second base coat. Sand, then polymer.",
      "Trowel the first EarthCrete coat in the chosen shade. Sand, then polymer.",
      "Trowel the second EarthCrete coat. Sand lightly without burnishing, then polymer.",
      "Seal with three coats of two-part PU, sanding with 400 grit between the first two for a matt finish.",
    ],
    care: [
      "Sweep or dry-dust, then damp-mop with a pH-neutral cleaner.",
      "Wipe spills at once and do not leave water standing.",
      "Choose a matt seal where the floor is often wet.",
      "Put felt pads under furniture. A damaged panel is repaired by recoating that panel.",
    ],
  },
  "aar-coat": {
    buildUps: [
      {
        id: "lc13",
        label: "LC-13 and LC-14",
        note: "Smooth or rough lime concrete",
        coats: [quartzFine, finish("Aar Coat LC-13 or LC-14", "2 coats", 5), puMatt],
      },
      {
        id: "lc07",
        label: "LC-07",
        note: "Thinner lime coat",
        coats: [quartzFine, finish("Aar Coat LC-07", "2 coats", 11), puMatt],
      },
      {
        id: "lc01",
        label: "LC-01",
        note: "Lightest coat, on request",
        coats: [quartzFine, finish("Aar Coat LC-01", "2 coats", 15), puMatt],
      },
    ],
  },
  marbre: {
    buildUps: [
      { id: "gloss", label: "Marbre Gloss", note: "Polished by trowel, no separate seal", sheen: "gloss", coats: [finish("Marbre Gloss", "3 coats", 20)] },
      { id: "matt", label: "Marbre Matt", note: "Moroccan clay look", coats: [finish("Marbre Matt", "3 coats", 25), puMatt] },
    ],
    steps: [
      "Prime a smooth, sound wall and let it dry.",
      "Thin each coat with 5 to 10% clean water and trowel it on in short, varied strokes.",
      "Build three thin coats, compressing each with the trowel.",
      "For gloss, buff the last coat with a clean steel trowel until it shines. For matt, leave it unburnished and seal with one matt PU coat.",
    ],
    care: ["Wipe with a soft, damp cloth.", "Avoid excess water, soap and abrasive pads."],
  },
  marmarino: {
    // MADIO confirmed semi-gloss as the finished sheen (Dec 2026). No source names
    // a semi-gloss topcoat, so the clear coat is listed without a sheen of its own.
    buildUps: [{ id: "std", label: "Walls", note: "Smooth, semi-gloss", sheen: "semi-gloss", coats: [finish("Marmarino", "2 coats", 16), { ...puMatt, name: "Clear PU coat" }] }],
    looks: [
      { name: "Smooth", how: "Two coats, lightly burnished" },
      { name: "Micro-rough", how: "Three coats, left more open" },
    ],
  },
  "modera-lime": {
    buildUps: [{ id: "std", label: "Walls", coats: [quartzFine, finish("Modera Lime", "2 coats", 6), puMatt] }],
  },
  limewash: {
    buildUps: [{ id: "std", label: "Walls", coats: [limeBase, finish("Limewash", "2 to 3 coats", 40), sealMatt] }],
    steps: [
      "Clean, dry and putty the wall. MDF and wood take two coats of oil-based primer first.",
      "Roll on the base coat. Where two coats are needed, leave 6 to 8 hours between them.",
      "Dilute the limewash with 10 to 20% water and brush on two thin coats with a natural bristle brush, 6 to 8 hours apart.",
      "For a softer, cloudier wall, add a third coat diluted by half.",
      "Seal with the clear protective coat.",
    ],
  },
  "moon-dust": {
    buildUps: [{ id: "std", label: "Walls", coats: [limeBase, finish("Moon Dust metallic limewash", "2 to 3 coats", 60), puMatt] }],
  },
  silcol: {
    buildUps: [
      { id: "std", label: "Walls and facades", note: "2 to 3 mm", coats: [extPrimer, finish("Silcol", "2 coats", 90 / 28), sealGloss] },
    ],
  },
  tattva: {
    buildUps: [{ id: "std", label: "Walls", coats: [extPrimer, finish("Tattva micro-granite", "2 coats", 6), sealGloss] }],
  },
  "terra-naturale": {
    buildUps: [
      {
        id: "std",
        label: "Walls",
        coats: [
          { role: "Base", name: "Terra base coat", coats: "1 coat", sqft: 90, unit: "L" },
          finish("Terra Naturale, sprayed", "3 coats", 20),
          puMatt,
        ],
      },
    ],
  },
  oyster: { buildUps: [{ id: "std", label: "Interior walls", coats: [pearlBase, finish("Oyster", "1 to 2 coats", 80)] }] },
  "pearl-polo": {
    buildUps: [
      { id: "std", label: "Silver, snow-white, gold-copper", coats: [pearlBase, finish("Pearl Polo", "1 to 2 coats", 80)] },
      { id: "floe", label: "Crystal Floe", note: "Brighter, crystalline version", coats: [pearlBase, finish("Pearl Polo, Crystal Floe", "1 to 2 coats", 70)] },
    ],
  },
  "pearl-dazzle-dunes": {
    buildUps: [
      {
        id: "std",
        label: "Interior walls",
        coats: [{ ...pearlBase, sqft: 90 }, finish("Pearl Dazzle Dunes", "1 to 2 coats", 80)],
      },
    ],
  },
  "pearl-burst": { buildUps: [{ id: "std", label: "Accent walls", coats: [pearlBase, finish("Pearl Burst", "1 coat", 90)] }] },
  "pearl-glitter": { buildUps: [{ id: "std", label: "Over a finished wall", coats: [finish("Pearl Glitter", "2 coats", 80, "L")] }] },
  "texture-bubbles": { buildUps: [{ id: "std", label: "Interior walls", coats: [finish("Texture Bubbles", "1 coat", 10), puGloss] }] },
  "matt-decor": { buildUps: [{ id: "std", label: "Over a contrasting base colour", coats: [finish("Matt Decor", "1 coat", 130)] }] },
  gravon: {
    buildUps: [
      {
        id: "std",
        label: "Facades",
        coats: [{ ...quartzFine, name: "Quartz base coat" }, finish("Gravon", "2 coats", 5), sealGloss],
      },
    ],
  },
  "sculp-paste": {
    buildUps: [{ id: "std", label: "Stone effect", note: "5 to 6 mm deep", coats: [finish("Sculp Paste", "1 thick coat", 2), sealGloss] }],
  },
};

/** Final sheen of a build-up, read from its clear topcoat; "" where none is stated. */
export function sheenOf(b: BuildUp): string {
  if (b.sheen) return b.sheen;
  const top = b.coats.filter((c) => c.role === "Protection").pop();
  const m = top?.name.match(/matt or gloss|matt|gloss/)?.[0] ?? "";
  return m.includes(" or ") ? `[${m}]` : m;
}

/* ------------------------------------------------------------ arithmetic */

const SQFT_PER_M2 = 10.764;

/** Planning consumption per square metre, e.g. "1.8 kg / m²". */
export function perSqm(c: Coat): string {
  if (!c.sqft || !c.unit) return "";
  const v = SQFT_PER_M2 / c.sqft;
  return `${v < 1 ? v.toFixed(2) : v.toFixed(1)} ${c.unit} / m²`;
}

/** Published coverage, e.g. "6 sq ft per kg". */
export function perUnit(c: Coat): string {
  if (!c.sqft || !c.unit) return "";
  const v = c.sqft < 10 ? Math.round(c.sqft * 10) / 10 : Math.round(c.sqft);
  return `${v} sq ft per ${c.unit === "L" ? "litre" : c.unit}`;
}

/** Quantity of one coat for an area in m², with no wastage added. */
export function quantity(c: Coat, sqm: number): number | null {
  return c.sqft && c.unit ? (sqm * SQFT_PER_M2) / c.sqft : null;
}

/** One-line build-up, for FAQs and structured data. */
export const buildUpText = (b: BuildUp) =>
  b.coats
    .map((c) => `${c.name} (${c.coats}${c.sqft ? `, ${perSqm(c)}` : ""})`)
    .join("; ");
