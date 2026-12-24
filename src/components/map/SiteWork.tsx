// Photographs of finished MAP walls: the MADIO showroom and recent site work.
// Captions describe what is in the picture; clients and addresses stay out.
import React from "react";
import lounge from "../../assets/map-sites/site-lounge.webp";
import arches from "../../assets/map-sites/site-arches.webp";
import grooves from "../../assets/map-sites/site-grooves.webp";
import living from "../../assets/map-sites/site-living.webp";
import terrace from "../../assets/map-sites/site-terrace.webp";
import teal from "../../assets/map-sites/site-teal.webp";
import bronze from "../../assets/map-sites/site-bronze.webp";
import portal from "../../assets/map-sites/showroom-portal.webp";
import mirrors from "../../assets/map-sites/showroom-mirrors.webp";
import raking from "../../assets/map-sites/showroom-raking-light.webp";
import wall from "../../assets/map-sites/showroom-wall.webp";
import { container, eyebrowCls, h2Cls } from "./MapUI";

export const showroomPhotos = { portal, mirrors, raking, wall };

export const SITE_PHOTOS: { src: string; caption: string; cls: string }[] = [
  { src: lounge, caption: "Lounge walls wrapped in grey plaster, with lit recesses", cls: "col-span-2 md:col-span-6 aspect-[5/4]" },
  { src: grooves, caption: "Vertical grooves drawn into the wall, ending in a diamond band", cls: "md:col-span-3 aspect-[4/5] md:aspect-auto" },
  { src: living, caption: "Pale living-room wall with fine vertical joints", cls: "md:col-span-3 aspect-[4/5] md:aspect-auto" },
  { src: terrace, caption: "Terrace wall in a concrete finish around an oak door", cls: "col-span-2 md:col-span-5 aspect-[3/2]" },
  { src: arches, caption: "Arched panels set out between two windows", cls: "col-span-2 md:col-span-7 aspect-[16/9] md:aspect-auto" },
  { src: teal, caption: "Teal trowel work in overlapping strokes", cls: "md:col-span-7 aspect-square md:aspect-[16/8]" },
  { src: bronze, caption: "Bronze-toned relief, close up", cls: "md:col-span-5 aspect-square md:aspect-auto" },
];

export const SiteWork: React.FC = () => (
  <section className="py-20 lg:py-28 bg-charcoal text-white" aria-labelledby="site-work">
    <div className={container}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 reveal-on-scroll">
        <div className="lg:col-span-7">
          <span className={eyebrowCls}>On site</span>
          <h2 id="site-work" className={`${h2Cls} mt-5`}>
            Walls our team <span className="italic text-brand-gold">has finished</span>
          </h2>
        </div>
        <p className="lg:col-span-5 lg:self-end text-base text-white/70 leading-relaxed">
          Photographs from our own jobs, taken on site by the team that did the work.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-12 gap-3 md:gap-4">
        {SITE_PHOTOS.map((p) => (
          <figure key={p.src} className={`relative overflow-hidden bg-white/5 ${p.cls}`}>
            <img src={p.src} alt={`${p.caption}, finished by Madio Architectural Plasters`} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal/85 to-transparent px-4 pb-3 pt-10 text-xs text-white/90 leading-snug">
              {p.caption}
            </figcaption>
          </figure>
        ))}
      </div>
    </div>
  </section>
);
