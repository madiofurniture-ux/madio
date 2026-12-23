import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";
import {
  collectionPath,
  collectionsData,
  finishPhoto,
  finishesInFamily,
  hasValue,
  materialFamilies,
} from "../components/map/mapData";
import { MapEnquiryBand, MapPageIntro, PhotoComingSoon, container } from "../components/map/MapUI";

// Count the published shade ranges ("27 shades") for the intro figure.
const shadeTotal = collectionsData.reduce((sum, c) => {
  const m = c.shadesCount.match(/^(\d+)\s+shades?$/i);
  return m ? sum + Number(m[1]) : sum;
}, 0);
const rangedFinishes = collectionsData.filter((c) => hasValue(c.shadePrefix)).length;

export const ColorCollections: React.FC = () => {
  usePageMeta(
    "MAP Colour Library: Shade Ranges & Codes for Every Finish | Madio Architectural Plasters",
    `Shade ranges and shade codes for every Madio Architectural Plasters (MAP) finish, from Cimento and EarthCrete microcement to Marmarino, Limewash and Silcol. ${shadeTotal}+ published shades; physical shade cards in Kondapur, Hyderabad.`,
    { jsonLd: [breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "Colour Library", path: "/map/colors" }])] }
  );

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="Colour library"
        title={<>Every shade range, <span className="italic text-brand-gold">in one place</span></>}
        lead="Each MAP finish comes in its own range of shades, identified by code. Use this library to note the range and codes you want, then choose the exact shade from the physical card, because a screen cannot show the true colour and depth of a plaster."
        aside={
          <dl className="grid grid-cols-2 gap-px bg-black/10 border border-black/10">
            <div className="bg-white p-5">
              <dt className="text-[10px] uppercase tracking-[0.2em] text-brand-grey">Published shades</dt>
              <dd className="font-serif font-light text-4xl text-brand-black mt-1">{shadeTotal}+</dd>
            </div>
            <div className="bg-white p-5">
              <dt className="text-[10px] uppercase tracking-[0.2em] text-brand-grey">Coded ranges</dt>
              <dd className="font-serif font-light text-4xl text-brand-black mt-1">{rangedFinishes}</dd>
            </div>
          </dl>
        }
      />

      <div className={`${container} py-20 lg:py-28 space-y-20`}>
        {materialFamilies.map((f) => (
          <section key={f.id} aria-labelledby={`c-${f.id}`}>
            <h2 id={`c-${f.id}`} className="font-serif font-light text-3xl md:text-4xl text-brand-black border-b border-black/10 pb-5 mb-8 reveal-on-scroll">
              {f.label}
            </h2>
            <div className="divide-y divide-black/10 border-y border-black/10 bg-white">
              {finishesInFamily(f.id).map((c) => {
                const photo = finishPhoto(c, 3);
                return (
                  <article key={c.id} className="grid grid-cols-12 gap-4 sm:gap-6 p-4 sm:p-6 items-center">
                    <div className="col-span-4 sm:col-span-2 aspect-square overflow-hidden bg-[#EBE6DC]">
                      {photo ? (
                        <img src={photo} alt={`${c.name} surface`} loading="lazy" decoding="async" className="w-full h-full object-cover" />
                      ) : (
                        <PhotoComingSoon name={c.name} className="w-full h-full [&>span:first-child]:text-base" />
                      )}
                    </div>
                    <div className="col-span-8 sm:col-span-4">
                      <h3 className="font-serif font-light text-2xl text-brand-black">
                        <Link to={collectionPath(c.id)} className="hover:text-brand-gold transition-colors">{c.name}</Link>
                      </h3>
                      <p className="text-[10px] uppercase tracking-[0.2em] text-brand-gold mt-1">{c.tagline}</p>
                    </div>
                    <div className="col-span-6 sm:col-span-2">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-grey">Range</span>
                      <span className="block text-base text-brand-black mt-1">{hasValue(c.shadesCount) ? c.shadesCount : "On request"}</span>
                    </div>
                    <div className="col-span-6 sm:col-span-2">
                      <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-grey">Codes</span>
                      <span className="block font-mono text-xs text-brand-black mt-1.5">{hasValue(c.shadePrefix) ? c.shadePrefix : "On the card"}</span>
                    </div>
                    <div className="col-span-12 sm:col-span-2 flex sm:justify-end gap-4">
                      <Link
                        to={`/contact?source=map&collection=${c.id}`}
                        className="text-[11px] uppercase tracking-[0.2em] text-brand-black border-b border-brand-gold pb-0.5 hover:text-brand-gold transition-colors"
                      >
                        Shade card
                      </Link>
                      <Link to={collectionPath(c.id)} aria-label={`${c.name} details`} className="text-brand-black hover:text-brand-gold transition-colors">
                        <ArrowRight size={16} />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      <MapEnquiryBand
        eyebrow="Matching a palette?"
        title={<>Bring a fabric, a stone <span className="italic text-brand-gold">or a mood board</span></>}
        body="Share the colours you are working with and we will suggest the closest shades across the range, then send them on a mock-up board or lay them out for you at the Experience Center."
        whatsappText="Hello Madio Architectural Plasters, I'd like help matching shades for my project."
      />
    </div>
  );
};
