import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { mapFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { ScrollCue } from "../components/ScrollCue";
import { ProjectSteps } from "../components/PeopleAndProcess";
import mapLogo from "../assets/brand/map-logo-white.webp";
import {
  collectionPath,
  collectionsData,
  editorial,
  finishesInFamily,
  hasValue,
  materialFamilies,
  placements,
  type Placement,
} from "../components/map/mapData";
import {
  FinishCard,
  MapEnquiryBand,
  PhotoComingSoon,
  bodyCls,
  btnPrimaryDark,
  btnSecondaryDark,
  container,
  eyebrowCls,
  h2Cls,
} from "../components/map/MapUI";

const FILTERS: ("All" | Placement)[] = ["All", "Interior walls", "Exterior & facade", "Floors", "Wet areas", "Accent walls"];

// The shared MAP FAQ lists the original nine finishes; this page names all of them.
const finishNames = collectionsData.map((c) => `${c.name} (${c.tagline.toLowerCase()})`).join(", ");
const landingFaqs = mapFaqs.map((f) =>
  f.q.startsWith("Which plaster")
    ? { ...f, a: `MAP has ${collectionsData.length} finishes: ${finishNames}. Decorative wall stencils are also available.` }
    : f
);

// Rows for the specification table: only finishes with published data.
const specRows = collectionsData.filter(
  (c) => hasValue(c.specs.thickness) || hasValue(c.specs.coverage) || hasValue(c.specs.voc)
);

export const Home: React.FC = () => {
  usePageMeta(
    "Madio Architectural Plasters (MAP) | Microcement, Lime & Venetian Plaster, Hyderabad",
    `Madio Architectural Plasters (MAP), Hyderabad: ${collectionsData.length} finishes across lime plasters, microcement, mineral stone, metallics, decorative textures and facade finishes, supplied and applied in-house. See every finish in Kondapur.`,
    {
      image: editorial.landingHero,
      jsonLd: [
        breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Madio Architectural Plasters (MAP) finishes",
          numberOfItems: collectionsData.length,
          itemListElement: collectionsData.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `${c.name}, ${c.tagline}`,
            url: absoluteUrl(collectionPath(c.id)),
          })),
        },
        faqJsonLd(landingFaqs),
      ],
    }
  );

  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const shown = useMemo(
    () => (filter === "All" ? collectionsData : collectionsData.filter((c) => placements[c.id]?.includes(filter))),
    [filter]
  );

  return (
    <div className="bg-warm-white">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-charcoal">
        <img
          src={editorial.landingHero}
          alt="Cimento microcement surface by Madio Architectural Plasters"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/40 to-charcoal/30" />
        <div className={`${container} relative z-10 w-full pt-40 pb-24 lg:pb-28 text-white`}>
          <img src={mapLogo} alt="Madio Architectural Plasters (MAP)" width={1400} height={416} className="w-44 md:w-56 h-auto mb-10" />
          <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Walls and floors with <span className="italic text-brand-gold">depth</span>, made by hand.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-white/75 mt-7 max-w-2xl">
            Microcement, Venetian and lime plasters, mineral and facade finishes, formulated and applied in-house by
            Madio Architectural Plasters (MAP) in Hyderabad, for homes, hotels, offices and stores.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a href="#finishes" className={btnPrimaryDark}>
              Explore the {collectionsData.length} finishes <ArrowRight size={14} />
            </a>
            <Link to="/contact?source=map" className={btnSecondaryDark}>
              Request a quote
            </Link>
          </div>
          <dl className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-px bg-white/10 border border-white/10 max-w-4xl">
            {[
              [String(collectionsData.length), "Finishes in the range"],
              [String(materialFamilies.length), "Material families"],
              ["In-house", "Supplied and applied"],
              ["Kondapur", "Every finish on display"],
            ].map(([v, l]) => (
              <div key={l} className="flex flex-col gap-1 bg-charcoal/60 backdrop-blur-sm px-5 py-5">
                <dt className="text-[10px] uppercase tracking-[0.2em] text-white/60 order-2">{l}</dt>
                <dd className="font-serif font-light text-3xl text-white">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <ScrollCue />
      </section>

      {/* MATERIAL FAMILIES */}
      <section className="py-20 lg:py-28" aria-labelledby="families">
        <div className={container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 reveal-on-scroll">
            <div className="lg:col-span-6">
              <span className={eyebrowCls}>Start with the material</span>
              <h2 id="families" className={`${h2Cls} text-brand-black mt-5`}>
                Six families, <span className="italic text-brand-gold">one standard</span>
              </h2>
            </div>
            <p className={`${bodyCls} lg:col-span-6 lg:self-end`}>
              Every MAP finish belongs to a family by what it is made of. Pick the character you want, lime, cement,
              stone grain, pearl or texture, and the finishes in that family follow.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materialFamilies.map((f, i) => {
              const finishes = finishesInFamily(f.id);
              const img = editorial.family[f.id];
              return (
                <Link
                  key={f.id}
                  to={`/map/gallery?material=${f.id}`}
                  className="group relative block aspect-[4/5] overflow-hidden bg-charcoal reveal-on-scroll"
                  style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
                >
                  {img ? (
                    <img
                      src={img}
                      alt={`${f.label}: ${finishes.map((c) => c.name).join(", ")}`}
                      loading="lazy"
                      decoding="async"
                      className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                    />
                  ) : (
                    <PhotoComingSoon name={finishes.map((c) => c.name).join(" · ")} dark className="absolute inset-0 pb-40" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">
                      {finishes.length} {finishes.length === 1 ? "finish" : "finishes"}
                    </span>
                    <h3 className="font-serif font-light text-3xl mt-2">{f.label}</h3>
                    <p className="text-sm text-white/70 leading-relaxed mt-3">{f.blurb}</p>
                    <p className="text-[11px] uppercase tracking-[0.15em] text-white/60 mt-4">
                      {finishes.map((c) => c.name).join(" · ")}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* EVERY FINISH */}
      <section id="finishes" className="py-20 lg:py-28 bg-white border-y border-black/10 scroll-mt-20" aria-labelledby="every-finish">
        <div className={container}>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8 mb-10 reveal-on-scroll">
            <div className="max-w-2xl">
              <span className={eyebrowCls}>The full range</span>
              <h2 id="every-finish" className={`${h2Cls} text-brand-black mt-5`}>
                Every finish, <span className="italic text-brand-gold">where it belongs</span>
              </h2>
              <p className={`${bodyCls} mt-5`}>
                Filter by where the surface is going. A placement is shown only where the published data for that
                finish states it; ask us about anything else.
              </p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter finishes by placement">
              {FILTERS.map((f) => (
                <button
                  key={f}
                  type="button"
                  onClick={() => setFilter(f)}
                  aria-pressed={filter === f}
                  className={`px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                    filter === f
                      ? "bg-charcoal text-white border-charcoal"
                      : "border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {shown.map((c) => (
              <FinishCard key={c.id} c={c} slot={2} showSummary={false} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Link to="/map/products" className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors border-b border-charcoal/40 pb-1">
              Compare finishes in the collection index <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* ONE TEAM STORY */}
      <section className="py-20 lg:py-28">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-6 reveal-on-scroll">
            <div className="aspect-[4/5] overflow-hidden bg-[#EBE6DC]">
              <img
                src={editorial.landingStory}
                alt="Exterior Stucco facade finish by Madio Architectural Plasters"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 reveal-on-scroll">
            <span className={eyebrowCls}>Supply and apply</span>
            <h2 className={`${h2Cls} text-brand-black mt-5`}>
              One team, from the <span className="italic text-brand-gold">sample board</span> to the last coat
            </h2>
            <p className={`${bodyCls} mt-6`}>
              Paint covers a wall; a plaster finish becomes part of it. Because MAP supplies the finish and applies it
              with its own applicators, the people who match your shade are the same people who prepare the surface and
              trowel it on.
            </p>
            <ul className="mt-8 space-y-5 border-t border-black/10 pt-8">
              {[
                ["Mock-up boards", "Custom boards in your shade and texture, couriered to architecture offices on request, so you judge the finish in your own light."],
                ["Specification-ready", "Thickness, substrate, coverage, VOC and pack sizes on each finish page, wherever the figures are published."],
                ["Applied in-house", "Our applicators lay the finish coat by coat and walk you through the result at handover."],
              ].map(([t, b]) => (
                <li key={t} className="grid grid-cols-12 gap-4">
                  <span className="col-span-12 sm:col-span-4 text-[11px] uppercase tracking-[0.2em] text-brand-black pt-1">{t}</span>
                  <span className="col-span-12 sm:col-span-8 text-sm text-brand-grey leading-relaxed">{b}</span>
                </li>
              ))}
            </ul>
            <Link to="/map/about" className="mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors">
              About MAP <ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* SPEC TABLE */}
      <section className="py-20 lg:py-28 bg-white border-t border-black/10" aria-labelledby="spec-glance">
        <div className={container}>
          <div className="max-w-2xl mb-12 reveal-on-scroll">
            <span className={eyebrowCls}>For specification</span>
            <h2 id="spec-glance" className={`${h2Cls} text-brand-black mt-5`}>
              Finish data <span className="italic text-brand-gold">at a glance</span>
            </h2>
            <p className={`${bodyCls} mt-5`}>
              Published figures from the MAP range. A dash means the figure is not published yet; we share it on
              request.
            </p>
          </div>
          <div className="overflow-x-auto border border-black/10">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="bg-warm-white">
                <tr className="text-[10px] uppercase tracking-[0.2em] text-brand-grey">
                  <th scope="col" className="px-5 py-4 font-medium">Finish</th>
                  <th scope="col" className="px-5 py-4 font-medium">Thickness</th>
                  <th scope="col" className="px-5 py-4 font-medium">Coverage</th>
                  <th scope="col" className="px-5 py-4 font-medium">VOC</th>
                  <th scope="col" className="px-5 py-4 font-medium">Range</th>
                </tr>
              </thead>
              <tbody>
                {specRows.map((c) => (
                  <tr key={c.id} className="border-t border-black/10 align-top">
                    <th scope="row" className="px-5 py-4 font-normal">
                      <Link to={collectionPath(c.id)} className="font-serif text-lg text-brand-black hover:text-brand-gold transition-colors">
                        {c.name}
                      </Link>
                      <span className="block text-[10px] uppercase tracking-[0.15em] text-brand-grey mt-0.5">{c.tagline}</span>
                    </th>
                    <td className="px-5 py-4 text-brand-grey">{hasValue(c.specs.thickness) ? c.specs.thickness : "—"}</td>
                    <td className="px-5 py-4 text-brand-grey">{hasValue(c.specs.coverage) ? c.specs.coverage : "—"}</td>
                    <td className="px-5 py-4 text-brand-grey">{hasValue(c.specs.voc) ? c.specs.voc : "—"}</td>
                    <td className="px-5 py-4 text-brand-grey">{hasValue(c.shadesCount) ? c.shadesCount : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ProjectSteps
        eyebrow="How a MAP project runs"
        title={<>From first sample <span className="italic text-[#C5A059]">to finished wall</span></>}
        intro="You see the real finish, in your own light, before a single wall is touched."
        steps={[
          { title: "Talk to us", body: "Visit the Experience Center, message us on WhatsApp, or share your drawings. Tell us about the space and the feeling you want." },
          { title: "See it in your own light", body: "We prepare a physical mock-up board in your chosen shade and texture and courier it to your office or site." },
          { title: "Choose and specify", body: "Each finish has its own page with where it works and the data we have on it, so it drops straight into your specification." },
          { title: "Applied by our own team", body: "Our applicators prepare the surface, lay the finish coat by coat, and walk you through the result at handover." },
        ]}
      />

      <FaqSection items={landingFaqs} title={<>Plasters &amp; microcement, <span className="italic text-[#C5A059]">answered.</span></>} />

      <MapEnquiryBand
        eyebrow="Start a conversation"
        title={<>Tell us about the wall <span className="italic text-brand-gold">you have in mind</span></>}
        body="A home, a hotel lobby, a store or a show flat. Send a photo or a drawing and we will suggest a finish and a shade, prepare a sample board, or walk you through the whole range in person in Kondapur."
        whatsappText="Hello Madio Architectural Plasters, I'd like advice on a plaster or microcement finish."
      />
    </div>
  );
};
