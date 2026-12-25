import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { mapFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { ScrollCue } from "../components/ScrollCue";
import { ProjectSteps } from "../components/PeopleAndProcess";
import { BuildUpDrawing } from "../components/map/MapTech";
import { SiteWork, showroomPhotos } from "../components/map/SiteWork";
import { mapSystems, perSqm } from "../data/mapSystems";
import mapLogo from "../assets/brand/map-logo-white.webp";
import {
  collectionPath,
  collectionsData,
  editorial,
  finishesInFamily,
  materialFamilies,
} from "../components/map/mapData";
import {
  MapEnquiryBand,
  bodyCls,
  btnPrimary,
  btnPrimaryDark,
  btnSecondaryDark,
  container,

  h2Cls,
} from "../components/map/MapUI";

const floor = mapSystems.earthcrete.buildUps[1];
const earthcrete = collectionsData.find((c) => c.id === "earthcrete")!;
// Finishes with a published build-up; the rest have none on file yet.
const documentedCount = collectionsData.filter((c) => mapSystems[c.id]).length;
const buildCount = Object.values(mapSystems).reduce((n, x) => n + x.buildUps.length, 0);

export const Home: React.FC = () => {
  usePageMeta(
    "Madio Architectural Plasters (MAP) | Microcement, Lime & Venetian Plaster, Hyderabad",
    `Madio Architectural Plasters (MAP), Hyderabad: ${collectionsData.length} finishes across microcement, lime plaster, stone, facade, metallic and decorative finishes, with coat-by-coat build-ups and consumption for ${documentedCount} of them. Supplied and applied by our own team.`,
    {
      image: showroomPhotos.portal,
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
        faqJsonLd(mapFaqs),
      ],
    }
  );

  return (
    <div className="bg-warm-white">
      {/* HERO */}
      <section className="relative min-h-[92vh] flex items-end overflow-hidden bg-charcoal">
        <img
          src={showroomPhotos.portal}
          alt="Sculpted portals finished in hand-trowelled plaster at the MADIO showroom, Kondapur"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/45 to-charcoal/25" />
        <div className={`${container} relative z-10 w-full pt-40 pb-24 lg:pb-28 text-white`}>
          <img src={mapLogo} alt="Madio Architectural Plasters (MAP)" width={1400} height={416} className="w-44 md:w-56 h-auto mb-10" />
          <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] max-w-4xl">
            Walls and floors with <span className="italic text-brand-gold">depth</span>, made by hand.
          </h1>
          <p className="text-base md:text-lg leading-relaxed text-white/75 mt-7 max-w-2xl">
            {collectionsData.length} microcement, lime, stone, metallic and facade finishes for homes, hotels, offices and
            stores. {documentedCount} of them are documented coat by coat, and all are laid by our own applicators.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Link to="/map/products" className={btnPrimaryDark}>
              See the {collectionsData.length} finishes <ArrowRight size={14} />
            </Link>
            <Link to="/map/technical-data" className={btnSecondaryDark}>
              Technical data
            </Link>
          </div>
        </div>
        <ScrollCue />
      </section>

      {/* MATERIAL FAMILIES */}
      <section className="py-20 lg:py-28" aria-labelledby="families">
        <div className={container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-14 reveal-on-scroll">
            <div className="lg:col-span-6">
                            <h2 id="families" className={`${h2Cls} text-brand-black`}>
                Six material <span className="italic text-brand-gold">families</span>
              </h2>
            </div>
            <p className={`${bodyCls} lg:col-span-6 lg:self-end`}>
              What a surface is made of decides how it feels, where it can go and how it ages. Start there, then choose
              the finish.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materialFamilies.map((f, i) => {
              const finishes = finishesInFamily(f.id);
              const img = editorial.family[f.id];
              return (
                <Link
                  key={f.id}
                  to={`/map/products#${f.id}`}
                  className="group relative block aspect-[4/5] overflow-hidden bg-charcoal reveal-on-scroll"
                  style={{ transitionDelay: `${(i % 3) * 0.08}s` }}
                >
                  <img
                    src={img}
                    alt={`${f.label} by Madio Architectural Plasters: ${finishes.map((c) => c.name).join(", ")}`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 w-full h-full object-cover opacity-85 transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <h3 className="font-serif font-light text-3xl">{f.label}</h3>
                    <p className="text-sm text-white/70 leading-relaxed mt-3">{f.blurb}</p>
                    <p className="text-sm text-white/90 mt-4 leading-relaxed">{finishes.map((c) => c.name).join(", ")}</p>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ENGINEERED BUILD-UP */}
      <section className="py-20 lg:py-28 bg-white border-y border-black/10" aria-labelledby="engineered">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-6 bg-warm-white border border-black/10 p-6 sm:p-10">
            <BuildUpDrawing build={floor} texture={earthcrete.image} name="EarthCrete microcement floor" />
          </div>
          <div className="lg:col-span-6">
            <h2 id="engineered" className={`${h2Cls} text-brand-black`}>
              A finish is a system, <span className="italic text-brand-gold">not a tin</span>
            </h2>
            <p className={`${bodyCls} mt-6`}>
              What you see is the last few millimetres. What makes it last is the order beneath: primer, base,
              reinforcement, finish and seal. This is the EarthCrete floor.
            </p>
            <ol className="mt-8 border-t border-black/15">
              {floor.coats.map((k, i) => (
                <li key={k.name} className="grid grid-cols-[2rem_1fr_auto] gap-3 py-3 border-b border-black/10 text-[15px]">
                  <span className="font-serif text-lg text-brand-gold leading-snug">{i + 1}</span>
                  <span className="text-brand-black leading-snug">{k.name}</span>
                  <span className="text-brand-grey text-right whitespace-nowrap">{perSqm(k) || k.coats}</span>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col sm:flex-row gap-4 sm:items-center">
              <Link to="/map/technical-data" className={btnPrimary}>
                All {buildCount} build-ups <ArrowRight size={14} />
              </Link>
              <Link to="/map/products/earthcrete" className="text-sm text-brand-black border-b border-brand-gold pb-1 self-start sm:self-auto hover:text-brand-gold transition-colors">
                EarthCrete data sheet
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SiteWork />

      {/* ONE TEAM STORY */}
      <section className="py-20 lg:py-28">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-6 reveal-on-scroll">
            <div className="aspect-[4/5] overflow-hidden bg-[#EBE6DC]">
              <img
                src={showroomPhotos.raking}
                alt="Hand-trowelled plaster wall at the MADIO showroom under a single spotlight"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          <div className="lg:col-span-6 reveal-on-scroll">
            <h2 className={`${h2Cls} text-brand-black`}>
              One team, from the <span className="italic text-brand-gold">sample board</span> to the last coat
            </h2>
            <p className={`${bodyCls} mt-6`}>
              MAP supplies the finish and lays it with its own applicators, so the people who match your shade also
              prepare the surface and trowel it on. The wall here is in our own showroom.
            </p>
            <ul className="mt-8 space-y-5 border-t border-black/10 pt-8">
              {[
                ["Mock-up boards", "Custom boards in your shade and texture, couriered to architecture offices on request, so you judge the finish in your own light."],
                ["Ready to specify", "Build-up, consumption, pack sizes and a clause to copy on the finish pages."],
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

      <FaqSection items={mapFaqs} title={<>Plasters &amp; microcement, <span className="italic text-[#C5A059]">answered.</span></>} />

      <MapEnquiryBand
        eyebrow="Start a conversation"
        title={<>Tell us about the wall <span className="italic text-brand-gold">you have in mind</span></>}
        body="A home, a hotel lobby, a store or a show flat. Send a photo or a drawing and we will suggest a finish and a shade, prepare a sample board, or walk you through the whole range in person in Kondapur."
        whatsappText="Hello Madio Architectural Plasters, I'd like advice on a plaster or microcement finish."
      />
    </div>
  );
};
