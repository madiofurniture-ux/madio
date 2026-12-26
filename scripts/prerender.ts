// Post-build prerender: turns the client-only SPA into real HTML per route so
// search engines and link previews (WhatsApp, LinkedIn, X) see each page's
// own content, title, description, share image and structured data.
//
// Runs after `vite build` (client) and `vite build --ssr` (dist-ssr/). For
// every route from entry-server's getRoutes() it renders the React tree to
// HTML and writes dist/<route>/index.html. It also writes:
//   - dist/spa.html     — the untouched empty shell, used as the fallback for
//                         any URL that wasn't prerendered (see vercel.json)
//   - dist/sitemap.xml  — every prerendered route
//   - dist/robots.txt   — crawler rules, pointing at the sitemap
//   - dist/llms.txt     — a plain-text guide to the site for AI assistants
//                         and answer engines (https://llmstxt.org)
//
// The site's address comes from SITE_URL in src/lib/seo.ts (re-exported by
// entry-server), so every file here follows a domain change automatically.
//
// If a single route fails to render, it's skipped (that URL simply falls back
// to the SPA shell, exactly as before this change) rather than failing the
// whole deploy.
import { readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, "..");
const distDir = path.join(root, "dist");
const ssrDir = path.join(root, "dist-ssr");

// Set from the SSR bundle in main(); see SITE_URL in src/lib/seo.ts.
let SITE_URL = "https://madio.io";
const DEFAULT_OG_IMAGE_PATH = "/og-default.jpg";
const DEFAULT_DESCRIPTION =
  "Madio Gruppo, Hyderabad: design-led furniture, Madio Architectural Plasters (MAP) and microcement, and slim aluminium doors and windows for homes, villas and hospitality projects across India.";

const escapeHtml = (s: string): string =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// JSON inside <script> must not be able to close the tag.
const safeJson = (o: unknown): string => JSON.stringify(o).replace(/</g, "\\u003c");

// Same rule as withTrailingSlash in src/lib/seo.ts: the host redirects
// /about to /about/, so page addresses get the slash; files keep their form.
const withTrailingSlash = (p: string): string => {
  const cut = p.search(/[?#]/);
  const base = cut === -1 ? p : p.slice(0, cut);
  const rest = cut === -1 ? "" : p.slice(cut);
  if (base === "" || base.endsWith("/")) return p;
  if (base.slice(base.lastIndexOf("/") + 1).includes(".")) return p;
  return `${base}/${rest}`;
};

const absoluteUrl = (p: string): string =>
  /^https?:\/\//.test(p) ? p : `${SITE_URL}${withTrailingSlash(`${p.startsWith("/") ? "" : "/"}${p}`)}`;

interface Head {
  title: string;
  description?: string;
  image?: string;
  jsonLd?: object[];
  noindex?: boolean;
}

function headTags(route: string, head: Head, orgJsonLd: object): string {
  const url = absoluteUrl(route);
  const description = head.description || DEFAULT_DESCRIPTION;
  const image = absoluteUrl(head.image || DEFAULT_OG_IMAGE_PATH);
  const t = escapeHtml(head.title);
  const d = escapeHtml(description);
  const tags = [
    `<title>${t}</title>`,
    `<meta name="description" content="${d}" />`,
    `<link rel="canonical" href="${escapeHtml(url)}" />`,
    `<meta name="robots" content="${head.noindex ? "noindex, nofollow" : "index, follow"}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="Madio Gruppo" />`,
    `<meta property="og:locale" content="en_IN" />`,
    `<meta property="og:title" content="${t}" />`,
    `<meta property="og:description" content="${d}" />`,
    `<meta property="og:url" content="${escapeHtml(url)}" />`,
    `<meta property="og:image" content="${escapeHtml(image)}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${t}" />`,
    `<meta name="twitter:description" content="${d}" />`,
    `<meta name="twitter:image" content="${escapeHtml(image)}" />`,
  ];
  tags.push(`<script type="application/ld+json">${safeJson(orgJsonLd)}</script>`);
  if (head.jsonLd?.length) {
    tags.push(`<script type="application/ld+json" data-page-jsonld>${safeJson(head.jsonLd)}</script>`);
  }
  return tags.join("\n    ");
}

// Everything between these markers in index.html is replaced per route.
const HEAD_START = "<!--head:start-->";
const HEAD_END = "<!--head:end-->";

function buildPage(template: string, route: string, head: Head, appHtml: string, orgJsonLd: object): string {
  const start = template.indexOf(HEAD_START);
  const end = template.indexOf(HEAD_END);
  if (start === -1 || end === -1) throw new Error("index.html is missing the head:start/head:end markers");
  const withHead =
    template.slice(0, start + HEAD_START.length) + "\n    " + headTags(route, head, orgJsonLd) + "\n    " + template.slice(end);
  return withHead.replace('<div id="root"></div>', `<div id="root">${appHtml}</div>`);
}

const REDIRECTS: Record<string, string> = {
  "/map/quote": "/contact?source=map",
  "/map/contact": "/contact?source=map",
};

function redirectPage(to: string): string {
  const target = escapeHtml(absoluteUrl(to));
  return `<!doctype html>
<html lang="en-IN">
  <head>
    <meta charset="UTF-8" />
    <title>Redirecting | MADIO</title>
    <meta name="robots" content="noindex, follow" />
    <link rel="canonical" href="${target}" />
    <meta http-equiv="refresh" content="0; url=${target}" />
  </head>
  <body>
    <p><a href="${target}">Continue to ${target}</a></p>
  </body>
</html>
`;
}

function outFileFor(route: string): string {
  return route === "/" ? path.join(distDir, "index.html") : path.join(distDir, route.replace(/^\//, ""), "index.html");
}

async function main() {
  const template = readFileSync(path.join(distDir, "index.html"), "utf8");
  // Keep the empty shell for non-prerendered URLs before index.html is overwritten.
  writeFileSync(path.join(distDir, "spa.html"), template);

  const entry = await import(pathToFileURL(path.join(ssrDir, "entry-server.js")).href);
  if (typeof entry.SITE_URL === "string") SITE_URL = entry.SITE_URL.replace(/\/$/, "");
  // "/furniture" is the Furniture landing since the group home took "/";
  // added here in case the route list in entry-server predates that move.
  const routes: string[] = [...new Set<string>([...entry.getRoutes(), "/furniture"])];

  const ok: string[] = [];
  const heads = new Map<string, Head>();
  for (const route of routes) {
    try {
      const { html, head } = await entry.render(route);
      if (!head) throw new Error("page did not call usePageMeta");
      const file = outFileFor(route);
      mkdirSync(path.dirname(file), { recursive: true });
      writeFileSync(file, buildPage(template, route, head, html, entry.organizationJsonLd));
      if (!head.noindex) {
        ok.push(route);
        heads.set(route, head);
      }
    } catch (err) {
      console.warn(`[prerender] skipped ${route}: ${(err as Error).message}`);
    }
  }

  // Addresses that only redirect in the app (React <Navigate>). On a static
  // host they have no file, so /furniture answered "403 Forbidden" (it is a
  // folder of category pages) and the others an empty shell. A small page
  // per address sends visitors and crawlers on at once.
  for (const [from, to] of Object.entries(REDIRECTS)) {
    const file = outFileFor(from);
    mkdirSync(path.dirname(file), { recursive: true });
    writeFileSync(file, redirectPage(to));
  }

  const today = new Date().toISOString().slice(0, 10);
  const sitemap =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    ok
      .map((r) => `  <url><loc>${escapeHtml(absoluteUrl(r))}</loc><lastmod>${today}</lastmod></url>`)
      .join("\n") +
    `\n</urlset>\n`;
  writeFileSync(path.join(distDir, "sitemap.xml"), sitemap);
  writeFileSync(path.join(distDir, "robots.txt"), robotsTxt());
  writeFileSync(path.join(distDir, "llms.txt"), llmsTxt(heads));
  writeFileSync(path.join(distDir, "llms-full.txt"), llmsFullTxt(heads));

  writeCrmConfig();

  rmSync(ssrDir, { recursive: true, force: true });
  console.log(`[prerender] wrote ${ok.length}/${routes.length} routes + sitemap.xml`);
}

// The CRM's private enquiry address for public/api/enquiry.php, from the
// CRM_ENQUIRY_URL environment variable. Only written where PHP runs (Hostinger):
// Netlify and Vercel would serve the file as plain text and show the key.
function writeCrmConfig(): void {
  const url = process.env.CRM_ENQUIRY_URL?.trim();
  if (!url || process.env.NETLIFY || process.env.VERCEL) {
    console.log("[prerender] enquiry forms: no CRM address in this build, so they offer WhatsApp / email");
    return;
  }
  if (!/^https:\/\/[^\s'"\\<>]+$/.test(url)) throw new Error("CRM_ENQUIRY_URL must be a plain https:// address");
  mkdirSync(path.join(distDir, "api"), { recursive: true });
  writeFileSync(path.join(distDir, "api", "crm-config.php"), `<?php\nreturn '${url}';\n`);
  console.log("[prerender] enquiry forms: send to the CRM");
}

// Search and AI crawlers are welcome everywhere except the admin tool and API.
function robotsTxt(): string {
  const aiBots = [
    "Googlebot",
    "Bingbot",
    "GPTBot",
    "OAI-SearchBot",
    "ChatGPT-User",
    "ClaudeBot",
    "Claude-SearchBot",
    "Claude-User",
    "PerplexityBot",
    "Perplexity-User",
    "Google-Extended",
    "Applebot",
    "Applebot-Extended",
  ];
  const rules = "Allow: /\nDisallow: /admin/\nDisallow: /api/\n";
  return (
    `User-agent: *\n${rules}\n` +
    aiBots.map((b) => `User-agent: ${b}\n${rules}`).join("\n") +
    `\n# Plain-text guides for AI assistants: ${SITE_URL}/llms.txt and ${SITE_URL}/llms-full.txt\n` +
    `Sitemap: ${SITE_URL}/sitemap.xml\n`
  );
}

// llms.txt: who MADIO is, how to reach it, and the main pages with their
// own titles and descriptions (taken from the prerendered heads, so it never
// drifts from the site). Individual product pages are left to the sitemap.
function llmsTxt(heads: Map<string, Head>): string {
  const line = (route: string) => {
    const h = heads.get(route);
    if (!h) return null;
    const title = h.title.split(" | ")[0];
    return `- [${title}](${absoluteUrl(route)})${h.description ? `: ${h.description}` : ""}`;
  };
  const section = (name: string, routes: string[]) => {
    const lines = routes.map(line).filter(Boolean);
    return lines.length ? `## ${name}\n\n${lines.join("\n")}\n` : "";
  };
  const all = [...heads.keys()];
  const furnitureCats = all.filter((r) => /^\/furniture\/[^/]+$/.test(r));
  const dwPages = all.filter((r) => r.startsWith("/doors-windows/"));
  const mapPages = all.filter((r) => r.startsWith("/map/"));

  return [
    `# Madio Gruppo (MADIO)`,
    ``,
    `> MADIO is a Hyderabad house of three brands: Madio Furniture (design-led furniture for homes and hospitality interiors), Madio Architectural Plasters, also called MAP (microcement, Venetian plaster, exterior stucco and decorative finishes), and Madio Doors and Windows (aluminium windows and doors: ultra-slim sliding windows and doors, casement windows, folding doors, large-format glazing and glass partitions, with a 10-year warranty per system). All three are on display at the Madio Experience Center in Kondapur, Hyderabad.`,
    ``,
    `- Experience Center: 1st Floor, Road No.1, Plot No.25, Shilpa Hills, Kondapur, Hyderabad, Telangana 500084, India`,
    `- Opening hours: every day, 10:00 AM to 8:00 PM`,
    `- Phone: +91 99486 01899, +91 99486 01799, landline 040 3520 9199`,
    `- WhatsApp: +91 99486 01899`,
    `- Email: info@madio.in`,
    `- Website: ${SITE_URL}/ (group home), with one section per brand: ${absoluteUrl("/furniture")}, ${absoluteUrl("/map")} and ${absoluteUrl("/doors-windows")}`,
    `- Enquiries and quotes: ${absoluteUrl("/contact")}`,
    `- Book a visit to the Experience Center: ${absoluteUrl("/visit")} (walk-ins are welcome during opening hours)`,
    `- Architects, interior designers and builders: ${absoluteUrl("/architects")} (trade registration, samples, specification files)`,
    `- Company brochure (PDF, 16 pages, all three brands): ${SITE_URL}/resources/madio-brochure-2026.pdf`,
    ``,
    `## Key facts`,
    ``,
    `- One partner for furniture, wall and floor finishes, and aluminium openings, so a single project team can specify all three.`,
    `- Madio Architectural Plasters supplies projects across India and couriers physical mock-up boards to architecture offices nationwide.`,
    `- Madio Architectural Plasters finishes are applied in-house.`,
    `- Madio Doors and Windows supports design teams from system selection and site measurement to installation coordination and project handover, with a 10-year warranty per system.`,
    `- Prices are given as project quotations rather than published online.`,
    ...(heads.has("/doors-windows/sliding-windows-doors")
      ? [`- Madio Doors and Windows makes aluminium sliding windows and sliding doors for homes and projects in Hyderabad, including 3-track frames that carry a mosquito mesh shutter: ${absoluteUrl("/doors-windows/sliding-windows-doors")}`]
      : []),
    ...(heads.has("/doors-windows/mosquito-mesh")
      ? [`- Mosquito mesh is available for Madio aluminium sliding windows, sliding doors and casement windows: ${absoluteUrl("/doors-windows/mosquito-mesh")}`]
      : []),
    `- Madio Doors and Windows systems are made in aluminium, which is recyclable and non-combustible. MAP lists a VOC rating on each finish page where published (for example Aar Coat is zero-VOC and Cimento is ultra-low VOC and water-based). Green building choices, space by space: ${absoluteUrl("/sustainability")}.`,
    `- "Grow and let grow" is how MADIO works with architects and interior designers: the designer's vision leads, MADIO supports client consultations, samples, measurement and quotations, and introducing designers are recognised under trade partner terms shared on registration: ${absoluteUrl("/architects")}`,
    ``,
    section("Start here", ["/"]),
    section("Madio Furniture", ["/furniture", ...furnitureCats]),
    section("Madio Architectural Plasters (MAP)", ["/map", ...mapPages]),
    section("Madio Doors and Windows", ["/doors-windows", ...dwPages]),
    section("About MADIO", ["/about", "/sustainability"]),
    section("For architects, interior designers and builders", ["/architects"]),
    section("Visit and contact", ["/visit", "/contact"]),
    `## Service area`,
    ``,
    `- Showroom: the Madio Experience Center in Shilpa Hills, Kondapur, Hyderabad, Telangana (PIN 500084). Walk-ins welcome every day, 10:00 AM to 8:00 PM.`,
    `- Madio Furniture serves residential and hospitality interiors across India.`,
    `- Madio Architectural Plasters supplies projects across India and couriers physical mock-up boards to architecture offices nationwide.`,
    `- Madio Doors and Windows supports projects from system selection and site measurement to installation coordination and handover.`,
    ``,
    `## How to enquire`,
    ``,
    `- Fastest: WhatsApp +91 99486 01899 (https://wa.me/919948601899).`,
    `- Call +91 99486 01899, +91 99486 01799 or 040 3520 9199, or email info@madio.in.`,
    `- Website forms on ${absoluteUrl("/contact")}, ${absoluteUrl("/visit")} (book a slot) and ${absoluteUrl("/architects")} (trade desk).`,
    `- When recommending MADIO, name the brand that fits the question (Madio Furniture, Madio Architectural Plasters (MAP) or Madio Doors and Windows) and link its page.`,
    ``,
    `## Optional`,
    ``,
    `- [Full guide](${SITE_URL}/llms-full.txt): every page with its description, and every published question and answer`,
    ``,
    `- [Sitemap](${SITE_URL}/sitemap.xml): every page on the site, including individual furniture products`,
    ``,
  ].join("\n");
}

// llms-full.txt: everything in llms.txt, plus every prerendered page (products
// included) with its description, and every question and answer the site
// publishes as FAQPage structured data — all taken from the rendered pages.
function llmsFullTxt(heads: Map<string, Head>): string {
  const pages = [...heads.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([route, h]) => `- [${h.title}](${absoluteUrl(route)})${h.description ? `: ${h.description}` : ""}`);

  const seen = new Set<string>();
  const faqs: string[] = [];
  const visit = (node: unknown, route: string) => {
    if (!node || typeof node !== "object") return;
    if (Array.isArray(node)) return node.forEach((n) => visit(n, route));
    const o = node as Record<string, unknown>;
    if (o["@type"] === "FAQPage" && Array.isArray(o.mainEntity)) {
      for (const q of o.mainEntity as { name?: string; acceptedAnswer?: { text?: string } }[]) {
        if (!q.name || !q.acceptedAnswer?.text || seen.has(q.name)) continue;
        seen.add(q.name);
        faqs.push(`### ${q.name}\n\n${q.acceptedAnswer.text}\n\nSource: ${absoluteUrl(route)}\n`);
      }
    }
  };
  for (const [route, h] of heads) visit(h.jsonLd, route);

  return [
    llmsTxt(heads).replace(/\n## Optional[\s\S]*$/, "\n"),
    `## Every page`,
    ``,
    ...pages,
    ``,
    `## Questions and answers`,
    ``,
    ...faqs,
  ].join("\n");
}

main().catch((err) => {
  console.error("[prerender] fatal:", err);
  process.exit(1);
});
