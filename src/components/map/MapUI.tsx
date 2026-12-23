// Building blocks shared by the MAP pages, following the site-wide layout
// conventions (container, eyebrow, headings, sharp buttons, hairline cards).
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { EXPERIENCE_CENTER, whatsappLink } from "../../data/business";
import { collectionPath, finishPhoto, placements, type Collection } from "./mapData";

export const container = "mx-auto max-w-7xl px-6 lg:px-10";
export const eyebrowCls = "text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium";
export const h1Cls = "font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05]";
export const h2Cls = "font-serif font-light text-4xl md:text-5xl leading-[1.1]";
export const bodyCls = "text-base md:text-lg leading-relaxed text-brand-grey";
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] bg-charcoal text-white hover:bg-brand-gold hover:text-charcoal transition-colors duration-300";
export const btnPrimaryDark =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] bg-brand-gold text-charcoal hover:bg-white transition-colors duration-300";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] border border-charcoal/80 text-brand-black hover:bg-charcoal hover:text-white transition-colors duration-300";
export const btnSecondaryDark =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] border border-white/40 text-white hover:border-brand-gold hover:text-brand-gold transition-colors duration-300";

/** Page intro for the inner MAP pages (one H1 each). */
export const MapPageIntro: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  lead: React.ReactNode;
  aside?: React.ReactNode;
}> = ({ eyebrow, title, lead, aside }) => (
  <section className="bg-warm-white pt-36 lg:pt-44 pb-14 lg:pb-20 border-b border-black/10">
    <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-10 items-end`}>
      <div className="lg:col-span-8">
        <span className={eyebrowCls}>{eyebrow}</span>
        <h1 className={`${h1Cls} text-brand-black mt-5`}>{title}</h1>
        <p className={`${bodyCls} mt-7 max-w-2xl`}>{lead}</p>
      </div>
      {aside && <div className="lg:col-span-4">{aside}</div>}
    </div>
  </section>
);

/** Neutral stand-in for a finish without licensed photography yet. */
export const PhotoComingSoon: React.FC<{ name: string; className?: string; dark?: boolean }> = ({
  name,
  className = "",
  dark,
}) => (
  <div
    role="img"
    aria-label={`${name}: photo coming soon`}
    className={`flex flex-col items-center justify-center text-center ${
      dark ? "bg-[#1d1b18] text-white/70" : "bg-gradient-to-br from-[#D4C9B8] to-[#C4B9A8] text-brand-black/70"
    } ${className}`}
  >
    <span className="font-serif font-light text-2xl md:text-3xl">{name}</span>
    <span className="mt-2 text-[10px] uppercase tracking-[0.25em]">Photo coming soon</span>
  </div>
);

export const PlacementTags: React.FC<{ id: string; dark?: boolean }> = ({ id, dark }) => {
  const list = placements[id];
  if (!list?.length) return null;
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label="Where it can be used">
      {list.map((p) => (
        <li
          key={p}
          className={`text-[10px] uppercase tracking-[0.15em] px-2 py-1 border ${
            dark ? "border-white/20 text-white/70" : "border-black/10 text-brand-grey"
          }`}
        >
          {p}
        </li>
      ))}
    </ul>
  );
};

/** Card linking to a finish page; `slot` picks which of its photos to show. */
export const FinishCard: React.FC<{ c: Collection; slot: number; showSummary?: boolean; eager?: boolean }> = ({
  c,
  slot,
  showSummary = true,
  eager,
}) => {
  const photo = finishPhoto(c, slot);
  return (
    <Link
      to={collectionPath(c.id)}
      className="group flex flex-col bg-white border border-black/10 hover:border-brand-gold/60 transition-colors duration-500"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-[#EBE6DC]">
        {photo ? (
          <img
            src={photo}
            alt={`${c.name}, ${c.tagline.toLowerCase()} by Madio Architectural Plasters`}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoComingSoon name={c.name} className="w-full h-full" />
        )}
        {c.shadesCount.trim() !== "" && (
          <span className="absolute top-3 left-3 bg-warm-white/95 text-[10px] uppercase tracking-[0.2em] text-brand-black px-2.5 py-1">
            {c.shadesCount}
          </span>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <span className="text-[10px] uppercase tracking-[0.25em] text-brand-gold font-medium">{c.tagline}</span>
        <h3 className="font-serif font-light text-2xl text-brand-black mt-2 group-hover:text-brand-gold transition-colors">
          {c.name}
        </h3>
        {showSummary && (
          <p className="text-sm text-brand-grey leading-relaxed mt-3 line-clamp-3">{c.description}</p>
        )}
        <div className="mt-5">
          <PlacementTags id={c.id} />
        </div>
        <span className="mt-auto pt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black group-hover:text-brand-gold transition-colors">
          View finish <ArrowRight size={13} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
};

/** Closing enquiry band: quote form, Experience Center visit and WhatsApp. */
export const MapEnquiryBand: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  body: string;
  collectionId?: string;
  whatsappText: string;
}> = ({ eyebrow, title, body, collectionId, whatsappText }) => (
  <section className="bg-charcoal text-white py-20 lg:py-28">
    <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}>
      <div className="lg:col-span-7 reveal-on-scroll">
        <span className={eyebrowCls}>{eyebrow}</span>
        <h2 className={`${h2Cls} mt-5`}>{title}</h2>
        <p className="text-base md:text-lg leading-relaxed text-white/70 mt-6 max-w-xl">{body}</p>
        <div className="mt-10 flex flex-col sm:flex-row gap-4">
          <Link to={collectionId ? `/contact?source=map&collection=${collectionId}` : "/contact?source=map"} className={btnPrimaryDark}>
            Request a quote <ArrowRight size={14} />
          </Link>
          <a href={whatsappLink(whatsappText)} target="_blank" rel="noopener noreferrer" className={btnSecondaryDark}>
            <MessageCircle size={14} /> WhatsApp us
          </a>
        </div>
      </div>
      <div className="lg:col-span-5 border border-white/10 p-8 reveal-on-scroll">
        <MapPin size={18} className="text-brand-gold" aria-hidden="true" />
        <p className="font-serif font-light text-2xl mt-4">{EXPERIENCE_CENTER.name}</p>
        <address className="not-italic text-sm text-white/70 leading-relaxed mt-3">{EXPERIENCE_CENTER.fullAddress}</address>
        <p className="text-sm text-white/70 mt-2">{EXPERIENCE_CENTER.hours}</p>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link to="/visit" className="text-[11px] uppercase tracking-[0.2em] text-brand-gold hover:text-white transition-colors">
            Plan a visit
          </Link>
          <a
            href={EXPERIENCE_CENTER.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[11px] uppercase tracking-[0.2em] text-brand-gold hover:text-white transition-colors"
          >
            Directions
          </a>
        </div>
      </div>
    </div>
  </section>
);
