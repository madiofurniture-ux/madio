import React from "react";
import { Link } from "react-router-dom";
import { Download } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { mapSystems, perSqm, perUnit, type Coat } from "../data/mapSystems";
import { collectionPath, collectionsData, finishesInFamily, hasValue, materialFamilies } from "../components/map/mapData";
import { MapEnquiryBand, MapPageIntro, container, h2Cls } from "../components/map/MapUI";

const systems = collectionsData.filter((c) => mapSystems[c.id]);
const buildCount = systems.reduce((n, c) => n + mapSystems[c.id].buildUps.length, 0);

const layer = (coats: Coat[], roles: Coat["role"][]) => coats.filter((c) => roles.includes(c.role));

const CoatCell: React.FC<{ coats: Coat[] }> = ({ coats }) => (
  <td className="px-4 py-4 align-top">
    {coats.length === 0 ? (
      <span className="text-brand-grey">None</span>
    ) : (
      coats.map((c) => (
        <span key={c.name} className="block mb-2 last:mb-0">
          <span className="text-brand-black">{c.name}</span>
          <span className="block text-xs text-brand-grey mt-0.5">
            {[c.coats, perSqm(c)].filter(Boolean).join(", ")}
          </span>
        </span>
      ))
    )}
  </td>
);

const PREP = [
  ["Cement plaster and screed", "Fully cured, dry, clean and free of dust, oil and loose paint. Level hollows and cracks with putty before the first coat."],
  ["Gypsum board and MDF", "Tape and fill joints, sand flush. MDF and wood take two coats of oil-based primer under Limewash and Silcol."],
  ["Existing tiles", "For EarthCrete: check that tiles are bonded, sand off the glaze and fill the joints with epoxy putty."],
  ["Floors", "EarthCrete floors go over a sound, level base with a two-part epoxy primer and embedded fibre mesh. Do not skip the mesh."],
  ["Outdoor walls", "Silcol, Tattva, Gravon and Sculp Paste are closed with a gloss protective coat. Detail copings and drips so water does not run down the face."],
];

const SPEC_STEPS = [
  ["Choose the system", "Pick the finish and the version from the table. The version decides the base and the texture."],
  ["Fix the shade and sheen", "Quote the shade code. The version fixes the sheen, except on EarthCrete floors and Exterior Stucco, where you choose it."],
  ["Approve a board", "We make an A4 board in that shade and texture. It stays on site as the reference."],
  ["Survey and quantities", "We measure, check the substrate and confirm quantities with wastage before work starts."],
];

export const MapTechnicalData: React.FC = () => {
  usePageMeta(
    "MAP Technical Data: Coat-by-Coat Build-Ups, Consumption & Shades | Madio Architectural Plasters",
    `Technical data for Madio Architectural Plasters: ${buildCount} build-ups across ${systems.length} finishes, with primer, base, finish and protective coats, consumption in kg per m², pack sizes, thickness and substrate preparation. For architects and specifiers.`,
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio Architectural Plasters", path: "/map" },
          { name: "Technical data", path: "/map/technical-data" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "TechArticle",
          headline: "Madio Architectural Plasters technical data",
          url: absoluteUrl("/map/technical-data"),
          about: systems.map((c) => ({ "@type": "Product", name: `${c.name} ${c.tagline}`, url: absoluteUrl(collectionPath(c.id)) })),
          audience: { "@type": "Audience", audienceType: "Architects, interior designers and specifiers" },
          publisher: { "@id": absoluteUrl("/#organization") },
        },
      ],
    }
  );

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="Technical data"
        title={<>Every system, <span className="italic text-brand-gold">coat by coat</span></>}
        lead={`${buildCount} build-ups across ${systems.length} finishes, in the order they go on the wall, with planning consumption for each coat.`}
        aside={
          <a
            href="/resources/madio-map-technical-data.pdf"
            download
            className="no-print inline-flex items-center gap-2 border border-charcoal/80 px-6 py-3.5 text-[11px] uppercase tracking-[0.16em] text-brand-black hover:bg-charcoal hover:text-white transition-colors"
          >
            <Download size={14} /> Download PDF, 4 pages
          </a>
        }
      />

      <section className="py-16 lg:py-20" aria-labelledby="build-ups">
        <div className={container}>
          <h2 id="build-ups" className={`${h2Cls} text-brand-black`}>Build-ups</h2>
          <p className="mt-4 max-w-2xl text-base text-brand-grey leading-relaxed">
            Consumption is for all the coats stated, before wastage. Texture, substrate and tool change it, so quantities
            are confirmed after a site survey.
          </p>
          <div className="mt-10 space-y-12">
            {materialFamilies.map((f) => {
              const rows = finishesInFamily(f.id).filter((c) => mapSystems[c.id]);
              if (!rows.length) return null;
              return (
                <div key={f.id}>
                  <h3 className="font-serif font-light text-3xl text-brand-black mb-4">{f.label}</h3>
                  <div className="overflow-x-auto border border-black/10 bg-white">
                    <table className="w-full min-w-[900px] text-left text-sm">
                      <thead className="bg-[#EFEAE0] text-xs text-brand-grey">
                        <tr>
                          <th scope="col" className="px-4 py-3 font-medium w-[17%]">Finish</th>
                          <th scope="col" className="px-4 py-3 font-medium w-[22%]">Primer and base</th>
                          <th scope="col" className="px-4 py-3 font-medium w-[23%]">Finish coat</th>
                          <th scope="col" className="px-4 py-3 font-medium w-[22%]">Tone and protection</th>
                          <th scope="col" className="px-4 py-3 font-medium">Packs</th>
                        </tr>
                      </thead>
                      <tbody>
                        {rows.flatMap((c) =>
                          mapSystems[c.id].buildUps.map((b, i) => (
                            <tr key={`${c.id}-${b.id}`} className="border-t border-black/10">
                              <th scope="row" className="px-4 py-4 align-top font-normal">
                                <Link to={collectionPath(c.id)} className="font-serif text-lg leading-tight text-brand-black hover:text-brand-gold">
                                  {c.name}
                                </Link>
                                <span className="block text-xs text-brand-grey mt-0.5">{b.label}</span>
                              </th>
                              <CoatCell coats={layer(b.coats, ["Primer", "Reinforcement", "Base"])} />
                              <CoatCell coats={layer(b.coats, ["Finish"])} />
                              <CoatCell coats={layer(b.coats, ["Tone", "Between coats", "Protection"])} />
                              <td className="px-4 py-4 align-top text-brand-grey">{i === 0 ? c.specs.packageSizes || "On request" : "As above"}</td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-white border-y border-black/10" aria-labelledby="properties">
        <div className={container}>
          <h2 id="properties" className={`${h2Cls} text-brand-black`}>Coverage and range</h2>
          <div className="mt-8 overflow-x-auto border border-black/10">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="bg-[#EFEAE0] text-xs text-brand-grey">
                <tr>
                  {["Finish", "Finish coat coverage", "Thickness", "Shades", "VOC"].map((h) => (
                    <th key={h} scope="col" className="px-4 py-3 font-medium">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {collectionsData.map((c) => {
                  const main = mapSystems[c.id]?.buildUps.flatMap((b) => b.coats.filter((k) => k.role === "Finish")) ?? [];
                  const cover = [...new Set(main.map(perUnit))].join("; ") || c.specs.coverage;
                  const cell = (v: string) => (
                    <td className="px-4 py-3.5 align-top text-brand-grey">{hasValue(v) ? v : "Ask us"}</td>
                  );
                  return (
                    <tr key={c.id} className="border-t border-black/10">
                      <th scope="row" className="px-4 py-3.5 align-top font-normal text-brand-black">{c.name}</th>
                      {cell(cover)}
                      {cell(c.specs.thickness)}
                      {cell(c.shadesCount || "Tinted to order")}
                      {cell(c.specs.voc)}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20`}>
          <div>
            <h2 className={`${h2Cls} text-brand-black`}>Preparing the surface</h2>
            <dl className="mt-8 border-t border-black/15">
              {PREP.map(([t, d]) => (
                <div key={t} className="py-4 border-b border-black/10">
                  <dt className="text-[15px] text-brand-black">{t}</dt>
                  <dd className="mt-1 text-sm text-brand-grey leading-relaxed">{d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className={`${h2Cls} text-brand-black`}>How to specify</h2>
            <ol className="mt-8 border-t border-black/15">
              {SPEC_STEPS.map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[2.5rem_1fr] gap-3 py-4 border-b border-black/10">
                  <span className="font-serif text-xl text-brand-gold leading-none pt-0.5">{i + 1}</span>
                  <span>
                    <span className="block text-[15px] text-brand-black">{t}</span>
                    <span className="block mt-1 text-sm text-brand-grey leading-relaxed">{d}</span>
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-6 text-sm text-brand-grey leading-relaxed">
              Each finish page has a ready specification clause to copy.
            </p>
          </div>
        </div>
      </section>

      <MapEnquiryBand
        eyebrow="Working on a schedule?"
        title={<>Send the drawings, <span className="italic text-brand-gold">get the clauses back</span></>}
        body="Share your finishes schedule or elevations. We will match each surface to a system, mark up the build-up and quantities, and prepare the boards."
        whatsappText="Hello Madio Architectural Plasters, I'm writing a finishes schedule and need technical help."
      />
    </div>
  );
};
