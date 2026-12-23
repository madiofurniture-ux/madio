// Opening types for the sliding and mosquito-mesh landing pages.
//
// Source: MADIO's own "Aluminium 49 Options Full Catalogue" (SharePoint,
// Windows (MDW), Nov 2026), the opening-types schedule the team quotes from.
// Sizes there are example sizes for quotation drawings, not limits: every
// opening is measured on site. Claims the catalogue makes that the published
// system specs don't back (for example thermal break on lift & slide) are
// left out on purpose. No supplier names, prices or client names.
import type { Faq } from "./faqs";
import type { ElevationType } from "../components/dw/Elevation";

export interface OpeningType {
  id: string;
  name: string;
  /** One line on how it opens. */
  how: string;
  /** Where it usually goes. */
  use: string;
  /** Example glass from the catalogue. */
  glass: string;
  /** Example size from the catalogue, W × H in mm. */
  example: string;
  elevation: ElevationType;
  mesh?: boolean;
}

export const slidingWindowTypes: OpeningType[] = [
  {
    id: "2-track-sliding-window",
    name: "2-track sliding window",
    how: "Two glass shutters on a 2-track frame, either one opens half the width.",
    use: "Bedrooms and living rooms",
    glass: "5 mm clear or toughened",
    example: "1500 × 1200",
    elevation: "sliding-2",
  },
  {
    id: "3-track-sliding-window-mesh",
    name: "3-track sliding window with mosquito mesh",
    how: "Two glass shutters plus a mosquito-mesh shutter on the third track.",
    use: "Any room that needs fresh air without insects",
    glass: "5 mm clear or toughened, SS 304 or fibreglass mesh",
    example: "1500 × 1200",
    elevation: "mesh",
    mesh: true,
  },
  {
    id: "3-track-mesh-ready",
    name: "3-track sliding window, mesh-ready",
    how: "Two glass shutters on a 3-track frame with the third track left free.",
    use: "Projects that want to add a mesh shutter later",
    glass: "5 mm clear or toughened",
    example: "1500 × 1200",
    elevation: "sliding-3",
    mesh: true,
  },
  {
    id: "3-track-3-shutter-window",
    name: "3-track, 3-shutter sliding window",
    how: "Three glass shutters, each on its own track, so two-thirds can open.",
    use: "Wide windows",
    glass: "5 mm toughened",
    example: "1800 × 1200",
    elevation: "sliding-3",
  },
  {
    id: "centre-opening-sliding-window",
    name: "4-shutter centre-opening sliding window",
    how: "Four shutters on a 2-track frame that meet and open at the centre.",
    use: "Wide openings and living rooms",
    glass: "5 or 6 mm toughened",
    example: "2400 × 1200",
    elevation: "sliding-2",
  },
  {
    id: "fixed-plus-sliding-window",
    name: "1 fixed + 1 sliding window",
    how: "One fixed glass panel beside one sliding shutter.",
    use: "Kitchens, where half the width opening is enough",
    glass: "5 mm toughened",
    example: "1500 × 1200",
    elevation: "combination",
  },
  {
    id: "sliding-window-fanlight",
    name: "Sliding window with a fixed fanlight",
    how: "Sliding shutters under a fixed glass fanlight, or above fixed safety glass at sill level.",
    use: "Tall openings for more daylight; floor-level windows where children play",
    glass: "5 mm toughened; 6 mm toughened or laminated for the fixed lower glass",
    example: "1500 × 1500",
    elevation: "combination",
  },
  {
    id: "sliding-window-mesh-vent",
    name: "3-track sliding window with mesh and a top vent",
    how: "3-track sliding with a mesh shutter, under a top-hung ventilator.",
    use: "Ventilation you can leave open in the rain, with the view kept",
    glass: "5 mm toughened",
    example: "1500 × 1500",
    elevation: "mesh",
    mesh: true,
  },
  {
    id: "slim-line-sliding-window",
    name: "Slim-line sliding window",
    how: "A narrow-interlock profile with a concealed lock, so the glass does the talking.",
    use: "View windows and premium homes",
    glass: "6 mm toughened or double glazed",
    example: "1800 × 1500",
    elevation: "sliding-2",
  },
];

export const slidingDoorTypes: OpeningType[] = [
  {
    id: "2-track-sliding-door",
    name: "2-track sliding door",
    how: "Two glass panels on a 2-track door frame, with heavy-duty rollers and a D-handle lock.",
    use: "Balconies and living rooms",
    glass: "6 or 8 mm toughened",
    example: "2400 × 2100",
    elevation: "sliding-2",
  },
  {
    id: "3-track-sliding-door-mesh",
    name: "3-track sliding door with mosquito mesh",
    how: "Two glass panels plus a mosquito-mesh panel on a 3-track frame, or mesh-ready with the third track free.",
    use: "Balcony doors you want to leave open in the evening",
    glass: "6 or 8 mm toughened, SS 304 or fibreglass mesh",
    example: "2400 × 2100",
    elevation: "mesh",
    mesh: true,
  },
  {
    id: "3-track-3-panel-door",
    name: "3-track, 3-panel sliding door",
    how: "Three glass panels, each on its own track.",
    use: "Wide balcony and garden openings",
    glass: "6 or 8 mm toughened",
    example: "3000 × 2100",
    elevation: "sliding-3",
  },
  {
    id: "centre-opening-sliding-door",
    name: "Centre-opening sliding door",
    how: "Two fixed side panels with two sliding panels that part at the centre.",
    use: "Living rooms and large balconies",
    glass: "8 mm toughened or double glazed",
    example: "3600 × 2400",
    elevation: "combination",
  },
  {
    id: "lift-and-slide-door",
    name: "Lift & slide door",
    how: "A large panel lifts off its seals to glide, then drops back to seal shut.",
    use: "Villas, high-rise apartments and large spans",
    glass: "8 mm toughened or double glazed",
    example: "3000 × 2400 to 6000 × 2700",
    elevation: "sliding-2",
  },
  {
    id: "stacking-sliding-door",
    name: "Stacking (telescopic) sliding door",
    how: "Linked panels on three tracks stack behind one fixed panel.",
    use: "Garden fronts that need two-thirds of the width open",
    glass: "8 mm toughened or double glazed",
    example: "4500 × 2400",
    elevation: "sliding-3",
  },
  {
    id: "slim-line-sliding-door",
    name: "Slim-line minimal sliding door",
    how: "An ultra-narrow interlock for floor-to-ceiling glass.",
    use: "City and garden views in premium homes",
    glass: "Double glazed or 10 mm toughened",
    example: "3000 × 2700",
    elevation: "sliding-2",
  },
];

/** Mesh options in hinged openings (the sliding ones are flagged `mesh` above). */
export const hingedMeshTypes: OpeningType[] = [
  {
    id: "casement-window-mesh",
    name: "Casement window with insect mesh",
    how: "An outward-opening casement with an inner hinged or roller mesh shutter.",
    use: "Kitchens and bedrooms",
    glass: "5 mm toughened",
    example: "600 × 1200",
    elevation: "casement",
    mesh: true,
  },
  {
    id: "casement-door-mesh",
    name: "Casement door with a mesh door",
    how: "A hinged glass door with an inner hinged mesh door in SS or fibreglass mesh.",
    use: "Kitchen and utility exits",
    glass: "6 mm toughened",
    example: "900 × 2100",
    elevation: "casement",
    mesh: true,
  },
];

export const meshMaterials = [
  {
    name: "SS 304 stainless steel mesh",
    body: "A fine steel weave that holds its shape and stands up to pets, children and years of sliding. A good pick for balconies and busy rooms.",
  },
  {
    name: "Fibreglass mesh",
    body: "Lighter and softer to look through, so the view stays clear. A good pick for bedrooms and windows you mostly look out of.",
  },
];

export const slidingFaqs: Faq[] = [
  {
    q: "What is the difference between a 2-track and a 3-track sliding window?",
    a: "A 2-track window has two glass shutters, so half the width opens. A 3-track window adds a third track, which can carry a mosquito-mesh shutter, a third glass shutter so two-thirds opens, or stay free so you can add mesh later.",
  },
  {
    q: "Which glass do aluminium sliding windows and doors use?",
    a: "Our sliding windows usually take 5 to 6 mm toughened glass, and sliding doors 6 to 8 mm toughened. Larger doors and quieter rooms take thicker glass, chosen for each opening within the system's glass range, which runs up to 38 mm and is listed on each system's page.",
  },
  {
    q: "How big can an aluminium sliding door be?",
    a: "It depends on the system. Madio Imperial Slim shutters reach 6000 mm high and 3500 mm wide, and Madio Vista Slim shutters 4500 mm high and 3000 mm wide. Three-track and bi-fold doors cover the widest openings. We confirm sizes after measuring your openings.",
  },
  {
    q: "Can I get a sliding window with a mosquito mesh?",
    a: "Yes. A 3-track sliding window or door carries a mosquito-mesh shutter on its third track, in SS 304 stainless steel or fibreglass mesh. If you are not sure yet, a mesh-ready 3-track frame lets you add the mesh later.",
  },
  {
    q: "Do you supply and install aluminium sliding windows and doors in Hyderabad?",
    a: "Madio Doors and Windows works from Hyderabad. Our team measures every opening on site, prepares drawings for approval and installs the windows and doors with trained teams. You can see the systems at the Madio Experience Center in Kondapur, open every day from 10 AM to 8 PM.",
  },
  {
    q: "What does an aluminium sliding window cost?",
    a: "We quote opening by opening, because the price depends on the system, size, glass, finish and mesh. Share your drawings or book a site visit and we will send a quotation.",
  },
];

export const meshFaqs: Faq[] = [
  {
    q: "Do Madio aluminium windows and doors come with mosquito mesh?",
    a: "Yes. Sliding windows and doors take a mosquito-mesh shutter on the third track of a 3-track frame. Casement windows take an inner hinged or roller mesh shutter, and casement doors an inner hinged mesh door.",
  },
  {
    q: "Which mosquito mesh is better, stainless steel or fibreglass?",
    a: "SS 304 stainless steel mesh is stronger and suits balconies, pets and busy rooms. Fibreglass mesh is lighter and easier to see through, which suits bedrooms and view windows. Tell us the rooms and we will suggest one for each.",
  },
  {
    q: "Can I add mosquito mesh to my windows later?",
    a: "If you choose a mesh-ready 3-track sliding frame, yes: the third track is left free so a mesh shutter can be added later. A 2-track frame has no room for a sliding mesh shutter, so it is worth deciding at the drawing stage.",
  },
  {
    q: "Is mosquito mesh available on sliding doors?",
    a: "Yes. A 3-track sliding door carries a mesh panel beside its two glass panels, so a balcony door can stay open in the evening without letting insects in.",
  },
  {
    q: "Do you fit mosquito mesh in Hyderabad?",
    a: "Yes. We measure, supply and fit aluminium windows and doors with mosquito mesh across Hyderabad. Book a site visit or come to the Madio Experience Center in Kondapur, open every day from 10 AM to 8 PM.",
  },
];
