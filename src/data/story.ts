// Shared "people" copy for the group pages: who we work with, how a project
// runs, and where MADIO stands on sustainability. Every statement restates a
// fact already published on the site (Experience Center details, MAP finish
// specs in collections.ts, Doors & Windows process and standards in
// doorsWindows.ts / dwArchitect.ts). Nothing here is a new promise.
//
// Gaps waiting for the owner's own words (do not invent them):
//  - Founding story: when and why MADIO began, who is behind it, cities and
//    projects worked in.
//  - Team photo with first names and roles.
//  - Sustainability commitments with dates, and any certifications held.
//  - Finished project photos with architect credit (with their OK).

export interface Audience {
  who: string;
  promise: string;
  text: string;
  link?: { label: string; to: string };
}

export const AUDIENCES: Audience[] = [
  {
    who: "Architects & interior designers",
    promise: "Your design, carried through",
    text: "Bring your client to the Experience Center for a private consultation. Take MAP mock-up boards back to your studio and judge finishes in your own light. Get door and window systems recommended opening by opening, with drawings for approval and an itemised quotation.",
    link: { label: "For architects & designers", to: "/architects" },
  },
  {
    who: "Builders & developers",
    promise: "One partner across the build",
    text: "Furniture, wall finishes and door and window systems from one team, so fewer vendors meet on your site. Site measurement, project quotations, installation coordination and a documented handover, with a 10-year warranty on each door and window system.",
    link: { label: "Discuss a project", to: "/architects#register" },
  },
  {
    who: "Homeowners",
    promise: "See it before you choose it",
    text: "Walk in any day from 10 AM to 8 PM, no appointment needed. Sit on the sofa, run a hand over the plaster, slide the door. Bring a floor plan or a few photos and a design consultant will help you see how it all comes together at home.",
    link: { label: "Plan your visit", to: "/visit" },
  },
  {
    who: "Hotels, offices & hospitality",
    promise: "Built for busy spaces",
    text: "Furniture for hospitality interiors, MAP finishes chosen for commercial lobbies and hotels, glass partitions for workplaces, and large-format glazing that brings daylight deep into a building.",
    link: { label: "Talk to us", to: "/contact?source=general" },
  },
];

export interface JourneyStep {
  title: string;
  text: string;
}

export const JOURNEY: JourneyStep[] = [
  {
    title: "Visit and talk",
    text: "Walk in or book a slot. Tell us about the space, the people who will use it and the budget. We listen before we suggest.",
  },
  {
    title: "See it, touch it, compare",
    text: "Furniture, finishes and systems side by side. MAP mock-up boards go back to your studio, and door and window options are matched to each opening.",
  },
  {
    title: "Measure and quote",
    text: "Our team measures on site and returns an itemised quotation, with 3D visualisation and technical drawings for approval where the project needs them.",
  },
  {
    title: "Make and install",
    text: "Systems are produced to their built dimensions and fitted by specialist-trained teams, and MAP finishes are applied by our own team, with care for the finishes around them.",
  },
  {
    title: "Handover, and after",
    text: "A quality audit, warranty documented per system, maintenance guidance and a helpline for anything you need later.",
  },
];

export interface Pillar {
  title: string;
  text: string;
  link?: { label: string; to: string };
}

// Where MADIO stands today. Each line is a published product fact.
export const SUSTAINABILITY_PILLARS: Pillar[] = [
  {
    title: "Made to last",
    text: "Aluminium door and window systems that resist corrosion and are built to stay in service for decades, with a 10-year warranty documented per system and annual maintenance guidance.",
    link: { label: "Why aluminium", to: "/doors-windows/design-materials" },
  },
  {
    title: "Circular by nature",
    text: "Aluminium is recyclable, so a frame that comes down at the end of its life can go back into the material stream instead of landfill. It is also non-combustible, and it resists rust and corrosion.",
    link: { label: "Aluminium compared", to: "/doors-windows/design-materials" },
  },
  {
    title: "Less energy in use",
    text: "Advanced sealing keeps out drafts and leaks, and glass chosen for each opening, up to 38 mm on our largest system, helps rooms stay cooler and quieter.",
    link: { label: "Systems and glazing", to: "/doors-windows/systems" },
  },
  {
    title: "Healthier walls",
    text: "Aar Coat is zero-VOC. Cimento is ultra-low VOC and water-based. EarthCrete and Exterior Stucco are low-VOC. Limewash breathes, and Silcol is made with natural stone granules.",
    link: { label: "Specs for every finish", to: "/map/products" },
  },
  {
    title: "Less waste on renovations",
    text: "EarthCrete microcement can go directly over sanded existing tiles, which cuts demolition, dust and time on site.",
    link: { label: "EarthCrete", to: "/map/products/earthcrete" },
  },
  {
    title: "Chosen with care, made to measure",
    text: "Every opening is measured on site and produced to its built dimensions, and MAP mock-up boards let you choose a finish in your own light before a wall is touched.",
  },
  {
    title: "Light and air",
    text: "Slim sightlines and large-format glazing bring daylight deeper into a building, and opening types such as tilt and turn let rooms ventilate naturally.",
    link: { label: "Opening types", to: "/doors-windows/resources" },
  },
];

// "Grow and let grow": the owner's own phrase (Dec 26) for how MADIO works with
// architects and interior designers. Each point restates something already
// published on the architects pages; the partner terms stay general, with no
// percentage named.
export const GROW_TOGETHER = {
  eyebrow: "Grow and let grow",
  intro:
    "Grow and let grow is how we work with architects and interior designers. Your design leads. Our part is to help it reach the site the way you drew it, and to support you in front of your client. When your projects go well, your practice grows, and the work you bring us helps MADIO grow too. Neither of us has to grow at the other's expense.",
  points: [
    {
      title: "Your design leads",
      text: "Door and window systems are recommended opening by opening and finishes are matched to your intent, with drawings for your approval.",
    },
    {
      title: "Your client, well looked after",
      text: "Bring your client to the Experience Center for a private consultation. Book ahead and the pieces, finishes and systems for your project are ready when you arrive.",
    },
    {
      title: "Less legwork for your studio",
      text: "MAP mock-up boards couriered to your studio, site measurement and itemised quotations, so your time goes into design.",
    },
    {
      title: "Growth that is shared",
      text: "Architects and designers who introduce clients to MADIO are recognised under our trade partner terms, which we share when you register.",
    },
  ],
};

// Green choices by space for the sustainability page. Each line restates a
// published fact: VOC ratings and substrates in collections.ts, aluminium
// properties in doorsWindows.ts, glass ranges in faqs.ts / doorsWindows.ts.
export interface GreenChoice {
  space: string;
  choice: string;
  why: string;
  link: { label: string; to: string };
}

export const GREEN_CHOICES: GreenChoice[] = [
  {
    space: "Living rooms and bedrooms",
    choice: "Aar Coat or Limewash on the walls",
    why: "Aar Coat is zero-VOC and breathable. Limewash is a breathable lime coating under half a millimetre thick.",
    link: { label: "Aar Coat", to: "/map/products/aar-coat" },
  },
  {
    space: "Floors and wet areas",
    choice: "Cimento microcement",
    why: "Ultra-low VOC and water-based, and joint-free across floors, walls and wet areas.",
    link: { label: "Cimento", to: "/map/products/cimento" },
  },
  {
    space: "Kitchen and bathroom renovations",
    choice: "EarthCrete over the existing tiles",
    why: "Low-VOC microcement that goes over tiles once the glaze is sanded off and the joints are filled, so less is torn out and thrown away.",
    link: { label: "EarthCrete", to: "/map/products/earthcrete" },
  },
  {
    space: "Facades",
    choice: "Exterior Stucco",
    why: "A low-VOC facade finish.",
    link: { label: "Exterior Stucco", to: "/map/products/exterior-stucco" },
  },
  {
    space: "Window and door frames",
    choice: "Aluminium systems",
    why: "Recyclable, non-combustible, and resistant to rust and corrosion, so frames last a long time before they need replacing.",
    link: { label: "Why aluminium", to: "/doors-windows/design-materials" },
  },
  {
    space: "Sun-facing openings",
    choice: "Glass chosen for the opening",
    why: "Glass for heat and noise can be specified within each system's glass range, from 4 mm up to 38 mm by system.",
    link: { label: "Systems and glass", to: "/doors-windows/systems" },
  },
  {
    space: "Rooms that need fresh air",
    choice: "Opening types such as tilt and turn",
    why: "Windows that open for ventilation as well as light.",
    link: { label: "Opening types", to: "/doors-windows/resources" },
  },
];
