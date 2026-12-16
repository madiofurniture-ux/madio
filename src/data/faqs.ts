// Questions and answers shown on the division home pages and sent to search
// and AI answer engines as FAQPage structured data. Every answer repeats a fact
// already published elsewhere on the site (address, hours, phone numbers,
// product ranges, warranty) — nothing new is claimed here.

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
    a: "MAP collections include Cimento microcement, Marbre Venetian plaster, Aar Coat, Exterior Stucco, 2D Metallics, Oyster, Texture Bubbles, Matt Decor and Pearl Burst, plus decorative wall stencils.",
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
    a: "Madio Doors and Windows offers architectural aluminium systems: ultra-slim sliding systems, casement doors and windows, large-format glazing, folding systems, glass partitions and motorised integrated blinds, with imported European hardware.",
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
  specs: { thickness: string; substrate: string; coverage: string; voc: string; recommendedTools: string };
}

const filled = (v: string) => v.trim() !== "" && v.trim().toLowerCase() !== "todo";

export function collectionFaqs(c: CollectionFaqSource): Faq[] {
  const s = c.specs;
  const out: Faq[] = [];
  out.push({
    q: `What is ${c.name}?`,
    a: `${c.name} is a ${c.tagline.toLowerCase()} from Madio Architectural Plasters (MAP), the decorative plaster brand of MADIO, Hyderabad.`,
  });
  if (filled(s.substrate)) {
    out.push({ q: `Which surfaces can ${c.name} be applied on?`, a: `${c.name} can be applied on: ${s.substrate}.` });
  }
  if (filled(s.thickness)) {
    out.push({ q: `How thick is a ${c.name} finish?`, a: `${c.name} is applied at ${s.thickness}.` });
  }
  if (filled(s.coverage)) {
    out.push({ q: `How much ${c.name} is needed per square metre?`, a: `Average coverage for ${c.name} is ${s.coverage}.` });
  }
  if (filled(s.voc)) {
    out.push({ q: `What is the VOC rating of ${c.name}?`, a: `${c.name} has a VOC rating of: ${s.voc}.` });
  }
  // Only when the value really is a shade count ("27 shades"); some
  // collections list finishes or products here instead.
  if (filled(c.shadesCount) && /\bshades?\b/i.test(c.shadesCount)) {
    out.push({
      q: `How many shades does ${c.name} come in?`,
      a: `${c.name} comes in ${c.shadesCount}${filled(c.shadePrefix) ? ` (${c.shadePrefix})` : ""}. The full set is in the MAP color library.`,
    });
  }
  out.push({
    q: `Where can I see ${c.name} samples in Hyderabad?`,
    a: `At the Madio Experience Center, ${ADDRESS}, open every day from 10:00 AM to 8:00 PM. MAP also couriers custom mock-up boards to architecture offices; request one through the contact page or on WhatsApp at +91 99486 01899.`,
  });
  return out;
}
