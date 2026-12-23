// Expert guide for the Doors & Windows Technical Resources page.
// Figures about Madio systems come only from the production partner's
// current catalogue (see doorsWindows.ts). Industry and standards content is
// general reference: it names standards without claiming that Madio systems
// hold a test class the catalogue doesn't give.

export interface GuideItem {
  term: string;
  text: string;
}

export const readingSpecs: GuideItem[] = [
  {
    term: "Interlock (sightline)",
    text: "The width where two sliding shutters meet. A narrower interlock means more glass and a cleaner view. Madio systems run from 17 mm to 25 mm.",
  },
  {
    term: "Wind load rating (kPa)",
    text: "The wind pressure the system is designed to hold. 1 kPa is about 102 kg pushing on every square metre of glass. Madio systems are rated from 0.8 kPa to 3.8 kPa.",
  },
  {
    term: "Glass range",
    text: "The glass thicknesses the profile can take. A wider range leaves room for heavier safety, acoustic or solar-control glass. Madio systems take 4 mm up to 38 mm.",
  },
  {
    term: "Roller capacity",
    text: "The weight each shutter can carry. A 3000 × 2400 mm shutter in 12 mm glass carries about 216 kg of glass alone, so large doors need heavy-duty rollers. Madio rollers are rated up to 500 kg.",
  },
  {
    term: "Frame and track size",
    text: "The width of the track sets how many shutters fit, and its height sets the step at the threshold. Low tracks give a near-flush step between rooms and terraces.",
  },
  {
    term: "Locking",
    text: "Single-point locks hold at one point; multi-point locks hold the shutter at several points along its height, which keeps tall shutters tight against wind and adds security.",
  },
];

export const windNotes = {
  title: "Wind load in Hyderabad",
  paragraphs: [
    "India's wind code, IS 875 (Part 3):2015, sets a basic wind speed of 44 m/s for Hyderabad. Design wind pressure follows from the code's formula pz = 0.6 Vz², where Vz is that speed adjusted for the building's height, the surrounding terrain, the ground's slope and how long the building must last.",
    "A window then sees more or less of that pressure depending on where it sits on the façade: corners and upper floors see the most. So the right rating depends on the project, not just the city.",
    "Madio matches each opening to a system whose rating covers it. Compact systems suit standard windows on lower floors; the higher-rated systems, up to 3.8 kPa, suit tall buildings, open sites and large glass panels.",
  ],
};

export const standards: GuideItem[] = [
  { term: "IS 1948", text: "Indian Standard for aluminium doors, windows and ventilators." },
  { term: "IS 16231", text: "Indian Standard on the use of glass in buildings, including where safety glass is needed for people's protection." },
  { term: "IS 875 (Part 3)", text: "Indian code for wind loads on buildings, used to work out the pressure a window must resist." },
  { term: "EN 12207 · EN 12208 · EN 12210", text: "European test classes for air permeability, watertightness and wind resistance, brought together in the product standard EN 14351-1." },
  { term: "ASTM E283 · E331 · E330", text: "The American tests for air leakage, water penetration and structural performance under wind pressure." },
  { term: "ISO 717-1 · EN ISO 10077", text: "How sound reduction (Rw, in dB) and thermal transmittance (Uw) of a window are rated." },
];

export const standardsNote =
  "When comparing suppliers, ask for test reports against these standards rather than brochure adjectives. Madio publishes the figures its production partner's catalogue states, and shares further test data for a project on request.";

export const modernIdeas: GuideItem[] = [
  { term: "Concealed frames", text: "Frames hidden in the walls, floor and ceiling so the glass appears to float. Offered in the Imperial Slim all-way and one-side concealed systems." },
  { term: "Minimal sightlines", text: "Interlocks as narrow as 17 mm on the Imperial Slim and Vista Slim, for near-uninterrupted views." },
  { term: "Large-format panels", text: "Floor-to-ceiling shutters up to 6000 × 3500 mm, carried on rollers rated to 500 kg." },
  { term: "Integrated pleated nets", text: "Insect nets built into the frame that fold away when not needed, instead of a separate mesh shutter." },
  { term: "Low thresholds", text: "Slim tracks, such as the 28 mm Ultra Slim and 31 mm Vista Slim frame heights, for a cleaner step between inside and outside." },
  { term: "Bi-fold openings", text: "Panels that fold to one side to open a whole wall to a garden or terrace." },
  { term: "Performance glass", text: "Laminated, acoustic and solar-control glass builds for noise and heat, chosen for each opening within the system's glass range." },
  { term: "Thermally broken profiles and motorised sliding", text: "Growing choices for very hot, glass-heavy or fully air-conditioned spaces. Tell us if your project needs them and we will advise on the options." },
];

export const strengths: GuideItem[] = [
  { term: "Up to 3.8 kPa", text: "Wind load rating on the Imperial Slim, the highest in the range." },
  { term: "17 mm", text: "Narrowest interlock, on the Imperial Slim and Vista Slim." },
  { term: "6000 × 3500 mm", text: "Largest shutter, on the Imperial Slim family." },
  { term: "500 kg", text: "Roller capacity per shutter on the Imperial Slim family." },
  { term: "Up to 38 mm", text: "Glass thickness, leaving room for safety and acoustic glass builds." },
  { term: "Multi-point", text: "Top and bottom multi locking on the larger systems." },
  { term: "ISO 9001:2015", text: "Certified production, with powder coating done in-house." },
  { term: "10 years", text: "Warranty on every window and door system." },
];

export const expertFaqs: { q: string; a: string }[] = [
  {
    q: "Sliding or casement: which keeps out rain and noise better?",
    a: "A casement closes against compression gaskets, so it usually seals tighter against wind-driven rain and noise. A sliding system saves space and gives much larger openings. Many homes use sliding doors for terraces and casements for bedrooms and bathrooms.",
  },
  {
    q: "Which glass should go in a full-height door or a low window?",
    a: "Glass that people can walk into should be safety glass, as IS 16231 sets out. Toughened glass breaks into small blunt pieces; laminated glass holds together when broken, which suits overhead glass and openings where a fall is possible.",
  },
  {
    q: "Why does the interlock width matter?",
    a: "On a sliding door it is the one vertical line you look through every day. A narrow interlock gives a cleaner view, but it must stay stiff enough for the shutter's height and the wind it faces, which is why the interlock is read together with the wind load rating.",
  },
  {
    q: "Does an aluminium frame make a room hotter?",
    a: "Most heat comes in through the glass, not the frame, because the glass is most of the area. Choosing the right glass for sun-facing openings does more for comfort than anything else. Lighter frame colours also reflect more sun.",
  },
  {
    q: "How should aluminium windows be looked after?",
    a: "Vacuum the tracks, wipe frames with mild soap and water, and avoid abrasive cleaners. Before the monsoon, check that the drainage slots in the sliding tracks are clear so water can run out.",
  },
];
