// Per-system questions for each Doors & Windows system page, sent to search
// and AI answer engines as FAQPage structured data. Built only from the
// system's own catalogue data in doorsWindows.ts and from contact details
// already published on the site. A spec that isn't in the catalogue produces
// no question here, so nothing new is claimed.

import { withArticle } from "../lib/withArticle";
import type { DWSystem } from "./doorsWindows";
import type { Faq } from "./faqs";
import { dwApplicationGroups } from "./dwArchitect";
import { EXPERIENCE_CENTER_ADDRESS } from "./experienceCenter";

const filled = (v: string | undefined): v is string =>
  !!v && v.trim() !== "" && v.trim().toLowerCase() !== "todo";

const rowValue = (s: DWSystem, re: RegExp) => s.specRows.find((r) => re.test(r.label));

export function systemFaqs(s: DWSystem): Faq[] {
  const out: Faq[] = [];
  out.push({
    q: `What is the ${s.name}?`,
    a: `The ${s.name} is ${withArticle(s.tagline.toLowerCase())} from Madio Doors & Windows, the architectural aluminium systems brand of MADIO, Hyderabad. ${s.description}`,
  });

  const groups = dwApplicationGroups.filter((g) => g.systemIds.includes(s.id));
  if (groups.length) {
    out.push({
      q: `Where is the ${s.name} used?`,
      a: `The ${s.name} sits in Madio's ${groups.map((g) => g.title).join(" and ")} range. ${groups[0].body}`,
    });
  }

  if (s.specRows.length) {
    out.push({
      q: `What are the technical specifications of the ${s.name}?`,
      a: `From the Madio Doors & Windows catalogue: ${s.specRows.map((r) => `${r.label.toLowerCase()} ${r.value}`).join("; ")}.`,
    });
  }

  const height = rowValue(s, /height \(max\)|max(imum)? .*height/i);
  const width = rowValue(s, /max(imum)? .*width/i);
  if (height || width) {
    out.push({
      q: `How large can ${withArticle(s.name)} opening be?`,
      a: `The catalogue gives ${[height && `a maximum height of ${height.value}`, width && `a maximum shutter width of ${width.value}`].filter(Boolean).join(" and ")} for the ${s.name}. Final sizes are confirmed by Madio's site measurement before production.`,
    });
  }

  const glass = rowValue(s, /glass/i);
  if (glass && filled(glass.value)) {
    out.push({ q: `What glass does the ${s.name} take?`, a: `${glass.label}: ${glass.value}.` });
  }

  const lock = rowValue(s, /locking type/i) ?? rowValue(s, /^(?!.*interlock).*lock/i);
  if (lock && filled(lock.value)) {
    out.push({ q: `What locking does the ${s.name} use?`, a: `${lock.label}: ${lock.value}.` });
  }

  if (filled(s.specs.warranty)) {
    out.push({ q: `What warranty comes with the ${s.name}?`, a: `The ${s.name} comes with a ${s.specs.warranty.replace(/(\d+)\s*years?/i, "$1-year").toLowerCase()} warranty.` });
  }

  out.push({
    q: `Where can I see the ${s.name} in Hyderabad?`,
    a: `At the Madio Experience Center, ${EXPERIENCE_CENTER_ADDRESS}, open every day from 10:00 AM to 8:00 PM.`,
  });
  out.push({
    q: `How do I get a quotation for the ${s.name}?`,
    a: `Share your drawings, opening sizes and project stage through the Madio Doors & Windows consultation page, or message Madio on WhatsApp at +91 99486 01899. Madio comes back with system recommendations and the next steps.`,
  });
  return out;
}
