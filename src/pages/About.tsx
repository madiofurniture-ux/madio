import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd, absoluteUrl } from "../lib/seo";
import { EXPERIENCE_CENTER } from "../data/business";
import { collectionsData, editorial, finishesInFamily, materialFamilies } from "../components/map/mapData";
import { showroomPhotos } from "../components/map/SiteWork";
import { MapEnquiryBand, MapPageIntro, bodyCls, container, eyebrowCls, h2Cls } from "../components/map/MapUI";

const PRINCIPLES = [
  {
    title: "Honest materials",
    body: "Lime, cement, quartz and natural stone granules sit behind most of our range, with mica and metallic pigments for the pearl finishes. We tell you plainly where each one works, inside or out, wet or dry, so it is chosen for the right place from the start.",
  },
  {
    title: "Made to your idea",
    body: "A raw, weathered crust or a soft polished glow, a shade pulled from a fabric swatch or a stone you love. We work the texture and colour with you until the sample matches what you have in mind.",
  },
  {
    title: "Beside you on site",
    body: "Physical A4 sample boards let you judge a finish in real light, and our own applicators lay it, so there is one team to talk to from the first sample to the last coat.",
  },
];

export const About: React.FC = () => {
  usePageMeta(
    "About Madio Architectural Plasters (MAP) | Decorative Plaster Brand, Hyderabad",
    "Who Madio Architectural Plasters (MAP) is: MADIO's decorative surfaces brand in Kondapur, Hyderabad, supplying and applying lime plasters, microcement, mineral, metallic and facade finishes for projects across India.",
    {
      image: editorial.aboutHero,
      jsonLd: [
        breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "About", path: "/map/about" }]),
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About Madio Architectural Plasters (MAP)",
          url: absoluteUrl("/map/about"),
          about: { "@type": "Brand", name: "Madio Architectural Plasters", url: absoluteUrl("/map") },
        },
      ],
    }
  );

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="About MAP"
        title={<>People who care about how a <span className="italic text-brand-gold">wall feels</span></>}
        lead="Madio Architectural Plasters (MAP) is the decorative surfaces brand of MADIO in Hyderabad. We supply microcement, Venetian and lime plasters, mineral, metallic and facade finishes, and we apply them with our own team."
      />

      {/* Story */}
      <section className="py-20 lg:py-28">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 reveal-on-scroll">
            <div className="col-span-8 aspect-[3/4] overflow-hidden bg-[#EBE6DC]">
              <img src={showroomPhotos.raking} alt="Hand-trowelled plaster wall with metal wall art at the MADIO showroom" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
            <div className="col-span-4 self-end aspect-[3/4] overflow-hidden bg-[#EBE6DC]">
              <img src={showroomPhotos.mirrors} alt="Warm lime-toned plaster wall with three wooden mirrors at the MADIO showroom" loading="lazy" decoding="async" className="w-full h-full object-cover" />
            </div>
          </div>
          <div className="lg:col-span-5 reveal-on-scroll">
            <span className={eyebrowCls}>Our way of working</span>
            <h2 className={`${h2Cls} text-brand-black mt-5`}>
              Based in Hyderabad, <span className="italic text-brand-gold">specified across India</span>
            </h2>
            <p className={`${bodyCls} mt-6`}>
              We still do things the hands-on way. A designer sends us a reference, we make a sample board, we adjust the
              shade and texture together, and the same team then lays the finish on site.
            </p>
            <p className={`${bodyCls} mt-5`}>
              Our mock-up boards travel to architecture offices across India, and MAP supplies residential projects,
              commercial lobbies and hotels in cities such as Mumbai, Bangalore, Delhi and Chennai.
            </p>
            <p className="mt-8 pt-6 border-t border-black/10 flex items-start gap-3 text-sm text-brand-black">
              <MapPin size={16} className="text-brand-gold mt-0.5 shrink-0" aria-hidden="true" />
              <span>{EXPERIENCE_CENTER.fullAddress}. {EXPERIENCE_CENTER.hours}.</span>
            </p>
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-20 lg:py-28 bg-white border-y border-black/10">
        <div className={container}>
          <div className="max-w-2xl mb-14 reveal-on-scroll">
            <span className={eyebrowCls}>What we stand for</span>
            <h2 className={`${h2Cls} text-brand-black mt-5`}>Three principles</h2>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-3 gap-px bg-black/10 border border-black/10">
            {PRINCIPLES.map((p, i) => (
              <li key={p.title} className="bg-white p-8 lg:p-10 reveal-on-scroll">
                <span className="font-serif font-light text-4xl text-brand-gold">0{i + 1}</span>
                <h3 className="font-serif font-light text-2xl text-brand-black mt-6">{p.title}</h3>
                <p className="text-sm md:text-base text-brand-grey leading-relaxed mt-4">{p.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Range summary */}
      <section className="py-20 lg:py-28">
        <div className={container}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-12 reveal-on-scroll">
            <div className="lg:col-span-6">
              <span className={eyebrowCls}>The range today</span>
              <h2 className={`${h2Cls} text-brand-black mt-5`}>
                {collectionsData.length} finishes, <span className="italic text-brand-gold">{materialFamilies.length} families</span>
              </h2>
            </div>
            <p className={`${bodyCls} lg:col-span-6 lg:self-end`}>
              From breathable limewash to joint-free microcement over existing tiles, the range covers interior walls,
              floors, wet areas and facades. Each one has a data sheet with its build-up and consumption.
            </p>
          </div>
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-black/10">
            {materialFamilies.map((f) => (
              <div key={f.id} className="py-6 sm:pr-8 border-b border-black/10">
                <dt className="font-serif font-light text-2xl text-brand-black">{f.label}</dt>
                <dd className="text-sm text-brand-grey mt-2">{finishesInFamily(f.id).map((c) => c.name).join(", ")}</dd>
              </div>
            ))}
          </dl>
          <Link to="/map/products" className="mt-10 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors">
            Browse the collections <ArrowRight size={13} />
          </Link>
        </div>
      </section>

      <MapEnquiryBand
        eyebrow="Have a space in mind?"
        title={<>Meet the team <span className="italic text-brand-gold">behind the finish</span></>}
        body="Talk to the people who match the shade and lay the finish. Ask for a sample board, share your drawings, or come and see the full range in Kondapur."
        whatsappText="Hello Madio Architectural Plasters, I'd like to discuss a project with your team."
      />
    </div>
  );
};
