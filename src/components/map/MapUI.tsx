// Building blocks shared by the MAP pages, following the site-wide layout
// conventions (container, eyebrow, headings, sharp buttons, hairline cards).
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MapPin, MessageCircle } from "lucide-react";
import { EXPERIENCE_CENTER, whatsappLink } from "../../data/business";
import { collectionPath, finishPhoto, hasValue, placements, type Collection } from "./mapData";

export const container = "mx-auto max-w-7xl px-6 lg:px-10";
export const eyebrowCls = "text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium";
export const h1Cls = "font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05]";
export const h2Cls = "font-serif font-light text-4xl md:text-5xl leading-[1.1]";
export const bodyCls = "text-base md:text-lg leading-relaxed text-brand-grey";
export const btnPrimary =
  "inline-flex items-center justify-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap bg-charcoal text-white hover:bg-brand-gold hover:text-charcoal transition-colors duration-300";
export const btnPrimaryDark =
  "inline-flex items-center justify-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap bg-brand-gold text-charcoal hover:bg-white transition-colors duration-300";
export const btnSecondary =
  "inline-flex items-center justify-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap border border-charcoal/80 text-brand-black hover:bg-charcoal hover:text-white transition-colors duration-300";
export const btnSecondaryDark =
  "inline-flex items-center justify-center gap-2 px-6 py-4 text-[11px] uppercase tracking-[0.16em] whitespace-nowrap border border-white/40 text-white hover:border-brand-gold hover:text-brand-gold transition-colors duration-300";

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

/** Image of a finish. Texture studies carry a caption so they are never read as photos. */
export const FinishImage: React.FC<{
  c: Collection;
  slot: number;
  className?: string;
  eager?: boolean;
  zoom?: boolean;
  caption?: boolean;
}> = ({ c, slot, className = "", eager, zoom, caption = true }) => (
  <div className={`relative overflow-hidden bg-[#EBE6DC] ${className}`}>
    <img
      src={finishPhoto(c, slot)}
      alt={
        c.photoPending
          ? `Texture study of ${c.name}, ${c.tagline.toLowerCase()}`
          : `${c.name}, ${c.tagline.toLowerCase()} by Madio Architectural Plasters`
      }
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={`w-full h-full object-cover ${zoom ? "transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]" : ""}`}
    />
    {c.photoPending && caption && (
      <span className="absolute bottom-0 right-0 bg-charcoal/75 text-white text-[10px] px-2.5 py-1">Texture study</span>
    )}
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

/** ["Interior walls", "Floors"] → "Interior walls, floors" */
export const sentence = (list: string[]) =>
  list.map((x, i) => (i === 0 ? x : x.charAt(0).toLowerCase() + x.slice(1))).join(", ");

/** Card linking to a finish page; `slot` picks which of its photos to show. */
export const FinishCard: React.FC<{ c: Collection; slot: number; showSummary?: boolean; eager?: boolean }> = ({
  c,
  slot,
  showSummary = true,
  eager,
}) => {
  return (
    <Link
      to={collectionPath(c.id)}
      className="group flex flex-col bg-white border border-black/10 hover:border-brand-gold/60 transition-colors duration-500"
    >
      <div className="relative">
        <FinishImage c={c} slot={slot} eager={eager} zoom className="aspect-[4/3]" />
        {c.shadesCount.trim() !== "" && (
          <span className="absolute top-3 left-3 bg-warm-white/95 text-[10px] uppercase tracking-[0.2em] text-brand-black px-2.5 py-1">
            {c.shadesCount}
          </span>
        )}
      </div>
      <div className="p-6 flex-1 flex flex-col">
        <h3 className="font-serif font-light text-2xl text-brand-black group-hover:text-brand-gold transition-colors">
          {c.name}
        </h3>
        <p className="text-sm text-brand-grey mt-1">{c.tagline}</p>
        {showSummary && (
          <p className="text-sm text-brand-grey leading-relaxed mt-4 line-clamp-3">{c.description}</p>
        )}
        <dl className="mt-auto pt-5 text-[13px] leading-relaxed text-brand-grey">
          {placements[c.id] && (
            <div className="flex gap-3 border-t border-black/10 py-2.5">
              <dt className="w-16 shrink-0 text-brand-black">Use</dt>
              <dd>{sentence(placements[c.id])}</dd>
            </div>
          )}
          {hasValue(c.specs.coverage) && (
            <div className="flex gap-3 border-t border-black/10 py-2.5">
              <dt className="w-16 shrink-0 text-brand-black">Material</dt>
              <dd>{c.specs.coverage.split(/ for | \(|; /)[0].replace("liter", "litre")}</dd>
            </div>
          )}
        </dl>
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
