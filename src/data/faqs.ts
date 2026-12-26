// Questions and answers shown on the division home pages and sent to search
// and AI answer engines as FAQPage structured data. Every answer repeats a fact
// already published elsewhere on the site (address, hours, phone numbers,
// product ranges, warranty) — nothing new is claimed here.

import { withArticle } from "../lib/withArticle";
import { buildUpText, type FinishSystem } from "./mapSystems";

export interface Faq {
  q: string;
  a: string;
}

const ADDRESS =
  "1st Floor, Road No.1, Plot No.25, Shilpa Hills, Kondapur, Hyderabad, Telangana 500084";

export const groupFaqs: Faq[] = [
  {
    q: "What is MADIO?",
    a: "MADIO (Madio Gruppo) is a Hyderabad house of three brands: Madio Furniture for design-led furniture, Madio Architectural Plasters (MAP) for microcement, Venetian plaster and decorative finishes, and Madio Doors and Windows for architectural aluminium door and window systems.",
  },
  {
    q: "Where is the Madio Experience Center in Hyderabad?",
    a: `The Madio Experience Center is at ${ADDRESS}. It is open every day from 10:00 AM to 8:00 PM, and furniture, finishes and door and window systems from all three brands are on display.`,
  },
  {
    q: "What furniture does Madio Furniture offer?",
    a: "Madio Furniture offers beds, bedside tables, daybeds, office furniture and sofas, outdoor furniture, mirrors, wall art, clocks, and coffee and cafe tables for residential and hospitality interiors across India.",
  },
  {
    q: "How do I get a quote from Madio?",
    a: "Send a request through the contact page on this website, message Madio on WhatsApp at +91 99486 01899, call +91 99486 01899, +91 99486 01799 or 040 3520 9199, or email info@madio.in. You can also walk into the Experience Center in Kondapur for a private design consultation.",
  },
  {
    q: "Does Madio work with architects and interior designers?",
    a: "Yes. Architects and designers can book a private design consultation at the Experience Center, and Madio Doors and Windows has a dedicated page for architects covering system selection, coordination, project quotations, installation and handover.",
  },
];

export const mapFaqs: Faq[] = [
  {
    q: "What is Madio Architectural Plasters (MAP)?",
    a: "Madio Architectural Plasters (MAP) is MADIO's decorative surfaces brand, based in Kondapur, Hyderabad. It supplies architectural plaster systems, microcements and mineral washes for interiors and facades.",
  },
  {
    q: "Which plaster and microcement finishes does MAP offer?",
    a: "MAP has 23 finishes in six families. Microcement: Cimento, EarthCrete. Lime: Aar Coat, Marbre, Marmarino, Modera Lime, Limewash, Moon Dust, Urban Plast. Mineral: Silcol, Tattva, Terra Naturale. Facade: Exterior Stucco, Gravon, Sculp Paste. Metallic and pearl: Oyster, Pearl Polo, Pearl Dazzle Dunes, 2D Metallics, Pearl Burst, Pearl Glitter. Decorative: Texture Bubbles, Matt Decor. Wall stencils are also available.",
  },
  {
    q: "What does an architect get from MAP for a specification?",
    a: "For 20 of the 23 finishes, the finish page shows the coats in order, planning consumption per square metre and pack sizes, with a specification clause to copy. The MAP technical data page lists those build-ups in one table. An A4 sample board in the chosen shade follows, and stays on site as the reference.",
  },
  {
    q: "Does MAP supply outside Hyderabad?",
    a: "Yes. MAP supplies its systems across India, for residential projects, commercial lobbies and hotels in cities such as Mumbai, Bangalore, Delhi and Chennai.",
  },
  {
    q: "How can I see MAP finishes or request a sample?",
    a: `Visit the Madio Experience Center at ${ADDRESS} (open daily, 10:00 AM to 8:00 PM), or request a sample through the contact page or on WhatsApp at +91 99486 01899.`,
  },
];

export const dwFaqs: Faq[] = [
  {
    q: "What door and window systems does Madio offer?",
    a: "Madio Doors and Windows offers architectural aluminium systems: ultra-slim sliding systems, casement doors and windows, large-format glazing, folding systems, glass partitions and motorised integrated blinds, with premium-grade hardware that undergoes strict testing.",
  },
  {
    q: "What warranty comes with Madio aluminium doors and windows?",
    a: "Each Madio Doors and Windows system comes with a 10-year warranty.",
  },
  {
    q: "Where can I see Madio aluminium doors and windows in Hyderabad?",
    a: `At the Madio Experience Center, ${ADDRESS}. It is open every day from 10:00 AM to 8:00 PM.`,
  },
  {
    q: "How do I start a door and window project with Madio?",
    a: "Send a project brief through the consultation page with your project type, stage, openings and timeline, or message Madio on WhatsApp at +91 99486 01899. Madio works with architects, designers, developers and homeowners.",
  },
];

// Per-collection questions for each MAP finish page. Built only from the
// collection's own published specs (src/data/collections.ts); a spec left
// blank there produces no question here.
export interface CollectionFaqSource {
  name: string;
  tagline: string;
  shadesCount: string;
  shadePrefix: string;
  specs: { thickness: string; substrate: string; coverage: string; voc: string; packageSizes: string; recommendedTools: string };
}

const filled = (v: string) => v.trim() !== "" && v.trim().toLowerCase() !== "todo";

export function collectionFaqs(c: CollectionFaqSource, system?: FinishSystem): Faq[] {
  const s = c.specs;
  const out: Faq[] = [];
  out.push({
    q: `What is ${c.name}?`,
    a: `${c.name} is ${withArticle(c.tagline.toLowerCase())} from Madio Architectural Plasters (MAP), the decorative plaster brand of MADIO, Hyderabad.`,
  });
  if (filled(s.substrate)) {
    out.push({ q: `Which surfaces can ${c.name} be applied on?`, a: `${c.name} can be applied on: ${s.substrate}.` });
  }
  if (filled(s.thickness)) {
    out.push({ q: `How thick is ${withArticle(c.name)} finish?`, a: `${c.name} is applied at ${s.thickness}.` });
  }
  if (filled(s.coverage)) {
    out.push({ q: `How much ${c.name} is needed per square metre?`, a: `Average coverage for ${c.name} is ${s.coverage}.` });
  }
  if (system) {
    out.push({
      q: `What are the layers of ${withArticle(c.name)} system?`,
      a:
        system.buildUps
          .map((b) => `${system.buildUps.length > 1 ? `${b.label}: ` : ""}${buildUpText(b)}.`)
          .join(" ") + " Quantities are planning figures before wastage.",
    });
  }
  if (system?.care?.length) {
    out.push({ q: `How is ${c.name} cleaned and looked after?`, a: system.care.join(" ") });
  }
  if (filled(s.packageSizes)) {
    out.push({ q: `What pack sizes does ${c.name} come in?`, a: `${c.name} is supplied in ${s.packageSizes}.` });
  }
  if (filled(s.voc)) {
    out.push({ q: `What is the VOC rating of ${c.name}?`, a: `${c.name} has a VOC rating of: ${s.voc}.` });
  }
  // Only when the value really is a shade count ("27 shades"); some
  // collections list finishes or products here instead.
  if (filled(c.shadesCount) && /\bshades?\b/i.test(c.shadesCount)) {
    out.push({
      q: `How many shades does ${c.name} come in?`,
      a: `${c.name} comes in ${c.shadesCount}${filled(c.shadePrefix) ? ` (${c.shadePrefix})` : ""}. The codes are in the MAP colour library, and the physical card is at the Experience Center.`,
    });
  }
  out.push({
    q: `Where can I see ${c.name} samples in Hyderabad?`,
    a: `At the Madio Experience Center, ${ADDRESS}, open every day from 10:00 AM to 8:00 PM. MAP also couriers custom mock-up boards to architecture offices; request one through the contact page or on WhatsApp at +91 99486 01899.`,
  });
  return out;
}

// For Architects & Designers page (/architects). Facts only from elsewhere on
// the site: the Experience Center, MAP sample boards (MAP finishes page), the
// Doors & Windows architect services and technical resources.
export const architectFaqs: Faq[] = [
  {
    q: "What does \"grow and let grow\" mean at MADIO?",
    a: "It is how MADIO works with architects and interior designers. The designer's vision leads; MADIO supports the project with private client consultations at the Experience Center, MAP mock-up boards couriered to studios, site measurement, itemised quotations and drawings for approval. Architects and designers who introduce clients are recognised under MADIO's trade partner terms, shared on registration.",
  },
  {
    q: "Does MADIO work with architects, interior designers and builders?",
    a: "Yes. Architects, interior designers, builders and developers can specify furniture, decorative plaster finishes and aluminium door and window systems from one place: Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows.",
  },
  {
    q: "Can I bring my client to the Madio Experience Center?",
    a: `Yes. The Madio Experience Center at ${ADDRESS} is open every day from 10:00 AM to 8:00 PM, with furniture, MAP finishes and door and window systems on display. Book a slot on the website so a consultant is ready for your client.`,
  },
  {
    q: "Can I get MAP finish samples sent to my office?",
    a: "Yes. Madio Architectural Plasters couriers customised physical mock-up boards to architecture offices across India. Request them through the For Architects page, the contact page or WhatsApp at +91 99486 01899.",
  },
  {
    q: "Where are specifications and technical documents?",
    a: "Each MAP finish has its own page with thickness, substrates, coverage and VOC where published. Madio Doors and Windows lists its technical resources, including a downloadable opening types catalogue, on its resources page. Other documents are shared on request.",
  },
  {
    q: "How does MADIO support a door and window specification?",
    a: "Madio Doors and Windows supports design teams with architectural consultation, system selection, material and dimensional coordination, project quotations, installation coordination and project handover.",
  },
  {
    q: "What warranty comes with Madio doors and windows?",
    a: "Each Madio Doors and Windows system has a 10-year warranty, documented per system at handover.",
  },
  {
    q: "How do I start a project with MADIO?",
    a: "Send your project type, stage, openings or areas and timeline on WhatsApp at +91 99486 01899, email info@madio.in, register on the For Architects page, or walk into the Madio Experience Center in Kondapur.",
  },
];

// Visit page (/visit).
export const visitFaqs: Faq[] = [
  {
    q: "Where is the Madio Experience Center?",
    a: `${ADDRESS}. Use the Get Directions button on the visit page to open the location in Google Maps.`,
  },
  {
    q: "When is the Madio Experience Center open?",
    a: "Every day, from 10:00 AM to 8:00 PM.",
  },
  {
    q: "Do I need an appointment to visit?",
    a: "No. You can walk in any day during opening hours. Booking a slot in advance lets the team prepare for your project and keep a design consultant free for you.",
  },
  {
    q: "What can I see at the Experience Center?",
    a: "Furniture from Madio Furniture, finishes from Madio Architectural Plasters (MAP) such as microcement and Venetian plaster, and aluminium door and window systems from Madio Doors and Windows, all in one place.",
  },
  {
    q: "What should I bring to a design consultation?",
    a: "A floor plan, drawings, site photos or rough measurements help the team give specific suggestions for furniture, finishes and openings.",
  },
];

// Sustainability page (/sustainability). Only published product facts:
// Doors & Windows materials and standards, MAP finish specs (collections.ts).
export const sustainabilityFaqs: Faq[] = [
  {
    q: "Are Madio aluminium doors and windows recyclable?",
    a: "Yes. Madio Doors and Windows systems are made in aluminium, which is recyclable. Aluminium is also non-combustible, resists rust and corrosion, and does not fade, warp or peel, so frames last a long time before they need replacing.",
  },
  {
    q: "Do Madio windows help keep rooms cooler?",
    a: "Aluminium frames give good insulation, and how comfortable a room stays depends mostly on the glass chosen. Glass is chosen for each opening, so for sun-facing openings Madio can specify glass for heat and noise within each system's glass range (from 4 mm up to 38 mm, by system).",
  },
  {
    q: "Which Madio Architectural Plasters finishes are low-VOC?",
    a: "Aar Coat is zero-VOC. Cimento is ultra-low VOC and water-based. EarthCrete, Exterior Stucco and 2D Metallics are low-VOC. Each finish page lists its VOC rating where it is published.",
  },
  {
    q: "Can a floor or wall be renovated without breaking the old tiles?",
    a: "EarthCrete microcement can be applied directly over existing tiles once the glaze is sanded off and the joints are filled, which cuts demolition, dust and time on a renovation.",
  },
  {
    q: "How long are Madio door and window systems covered?",
    a: "Each Madio Doors and Windows system has a 10-year warranty, documented per system at handover, with annual maintenance guidance.",
  },
  {
    q: "Which MADIO wall finishes are breathable?",
    a: "Aar Coat, a zero-VOC lime concrete finish, and Limewash, a lime coating under half a millimetre thick, are both breathable. Each finish page on madio.io lists its substrates, coverage and VOC rating where published.",
  },
  {
    q: "Can MADIO products help a project aiming for a green building rating?",
    a: "That depends on the project and the rating system, and your green building consultant decides what counts. MADIO shares the VOC ratings, glass options and product data they ask for, finish by finish and system by system.",
  },
];

// Questions for the group home page ("/"). Different questions from
// groupFaqs (About and the Furniture landing), so no page repeats another's
// answers. Each answer restates a fact already published on the site.
export const homeFaqs: Faq[] = [
  {
    q: "Can one team handle the furniture, wall finishes and windows for my project?",
    a: "Yes. MADIO brings Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows together, so furniture, wall and floor finishes, and aluminium door and window systems can be specified by a single project team.",
  },
  {
    q: "Do I need an appointment to visit the Experience Center?",
    a: `No. Walk-ins are welcome every day from 10:00 AM to 8:00 PM at ${ADDRESS}. Booking a slot through the Visit page or on WhatsApp at +91 99486 01899 lets the team have the right pieces, finishes and systems ready for you.`,
  },
  {
    q: "Does MADIO work on projects outside Hyderabad?",
    a: "Madio Furniture serves residential and hospitality interiors across India, and Madio Architectural Plasters supplies projects across India and couriers physical mock-up boards to architecture offices nationwide.",
  },
  {
    q: "How does MADIO share prices?",
    a: "Prices are given as project quotations rather than published online. Share your plan or a few photos through the enquiry form, WhatsApp or email and the team will come back with an itemised quotation.",
  },
  {
    q: "Is there a brochure I can share with my architect or family?",
    a: "Yes. The MADIO brochure covers furniture, Madio Architectural Plasters and Doors & Windows in 16 pages, and can be downloaded as a PDF from the footer of every page.",
  },
];
