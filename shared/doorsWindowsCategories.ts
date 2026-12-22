// ============================================================
// Doors & Windows category metadata — single source of truth.
//
// Mirrors shared/furnitureCategories.ts exactly in structure and purpose:
// deliberately framework-agnostic (no Vite-specific imports like
// import.meta.glob) so this file can be imported from BOTH:
//   - the frontend (src/data/doorsWindows.ts re-exports these), and
//   - Vercel serverless functions (api/*.ts) that need to validate an
//     upload's target category/folder server-side.
//
// The upload-provider folder for a category is always its `id` — e.g.
// category "vista-32" -> folder "vista-32" — same convention as
// Furniture (see shared/furnitureCategories.ts and api/cloudinary-sign.ts).
// ============================================================

export type DoorsWindowsCategoryId =
  | "imperial-slim"
  | "imperial-slim-concealed"
  | "imperial-slim-side-concealed"
  | "vista-slim"
  | "elite-gulf"
  | "ultra-slim"
  | "retro-gulf"
  | "eco-gulf"
  | "bifold"
  | "casement-door-50"
  | "casement-window-40"
  | "division-82"
  | "division-82-dg"
  | "division-85"
  | "division-85-dg"
  | "slimwall-25x50"
  | "grandwall-100"
  | "grandwall-100-dg"
  | "ultraslim-16x25"
  | "metal-ceiling-systems"
  | "balcony-railing-system"
  | "modular-partition-facade"
  | "motorised-integrated-blinds";

export interface DoorsWindowsCategoryMeta {
  id: DoorsWindowsCategoryId;
  name: string;
  description: string;
  isPopulated: boolean;
  // For un-populated categories: the one real, client-confirmed data point
  // (from the handwritten notes) — shown honestly instead of inventing specs.
  confirmedNote?: string;
  // Sliding Folding Bi-Fold only: real panel-arrangement configurations.
  panelConfigs?: string[];
}

export const doorsWindowsCategories: DoorsWindowsCategoryMeta[] = [
  {
    id: "imperial-slim",
    name: "Madio Imperial Slim",
    description: "Minimal-Frame Large-Format Sliding System.",
    isPopulated: true,
  },
  {
    id: "imperial-slim-concealed",
    name: "Madio Imperial Slim Concealed",
    description: "All-Way Concealed Frame Sliding System.",
    isPopulated: true,
  },
  {
    id: "imperial-slim-side-concealed",
    name: "Madio Imperial Slim Side-Concealed",
    description: "One-Side Concealed Sliding Door.",
    isPopulated: true,
  },
  {
    id: "vista-slim",
    name: "Madio Vista Slim",
    description: "Premium Slim Sliding System.",
    isPopulated: true,
  },
  {
    id: "elite-gulf",
    name: "Madio Elite Gulf",
    description: "Heavy-Duty Slim Sliding System.",
    isPopulated: true,
  },
  {
    id: "ultra-slim",
    name: "Madio Ultra Slim",
    description: "Minimal Sliding Window.",
    isPopulated: true,
  },
  {
    id: "retro-gulf",
    name: "Madio Retro Gulf",
    description: "Classic Gulf-Style Sliding System.",
    isPopulated: true,
  },
  {
    id: "eco-gulf",
    name: "Madio Eco Gulf",
    description: "Value Slim Sliding System.",
    isPopulated: true,
  },
  {
    id: "bifold",
    name: "Madio Bi-Fold",
    description: "Sliding Folding Door System.",
    isPopulated: true,
  },
  {
    id: "casement-door-50",
    name: "Madio Casement Door 50",
    description: "50 mm Hinged Door System.",
    isPopulated: true,
  },
  {
    id: "casement-window-40",
    name: "Madio Casement Window 40",
    description: "40 mm Casement Window.",
    isPopulated: true,
  },
  {
    id: "division-82",
    name: "Madio Division 82",
    description: "82 mm single glass partition.",
    isPopulated: true,
  },
  {
    id: "division-82-dg",
    name: "Madio Division 82 DG",
    description: "82 mm double glass partition.",
    isPopulated: true,
  },
  {
    id: "division-85",
    name: "Madio Division 85",
    description: "85 mm single glass partition.",
    isPopulated: true,
  },
  {
    id: "division-85-dg",
    name: "Madio Division 85 DG",
    description: "85 mm double glass partition.",
    isPopulated: true,
  },
  {
    id: "slimwall-25x50",
    name: "Madio Slimwall 25x50",
    description: "25 × 50 mm slim glass partition.",
    isPopulated: true,
  },
  {
    id: "grandwall-100",
    name: "Madio Grandwall 100",
    description: "100 mm single glass partition.",
    isPopulated: true,
  },
  {
    id: "grandwall-100-dg",
    name: "Madio Grandwall 100 DG",
    description: "100 mm double glass partition.",
    isPopulated: true,
  },
  {
    id: "ultraslim-16x25",
    name: "Madio Ultraslim 16x25",
    description: "16 × 25 mm slim glass partition.",
    isPopulated: true,
  },
  {
    id: "metal-ceiling-systems",
    name: "Metal Ceiling Systems",
    description: "Aluminium metal ceiling systems, including baffle-ceiling configurations.",
    isPopulated: false,
    confirmedNote: "Material: aluminium only. Includes a baffle-ceiling sub-type, covering all kinds of metal ceiling series.",
  },
  {
    id: "balcony-railing-system",
    name: "Balcony Railing System",
    description: "Aluminium balcony railing systems for residential and commercial facades.",
    isPopulated: false,
    confirmedNote: "Material: aluminium only.",
  },
  {
    id: "modular-partition-facade",
    name: "Modular Partition / Facade System",
    description: "Modular partition and facade systems for flexible interior and exterior configurations.",
    isPopulated: false,
  },
  {
    id: "motorised-integrated-blinds",
    name: "Motorised Integrated Blinds",
    description: "Motorised blind systems integrated within the glazed unit.",
    isPopulated: false,
  },
];

export const isDoorsWindowsCategoryId = (s: string): s is DoorsWindowsCategoryId =>
  doorsWindowsCategories.some((c) => c.id === s);
