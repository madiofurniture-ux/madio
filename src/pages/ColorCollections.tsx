import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";
import { whatsappLink } from "../data/business";
import { mapShades, shadesShown, totalShadesShown } from "../data/mapShades";
import { collectionPath, collectionsData, hasValue } from "../components/map/mapData";
import { MapEnquiryBand, MapPageIntro, container } from "../components/map/MapUI";
import { ShadeCard } from "../components/map/MapTech";

const carded = collectionsData.filter((c) => mapShades[c.id]);
const byCode = collectionsData.filter((c) => !mapShades[c.id] && hasValue(c.shadePrefix));
const toOrder = collectionsData.filter((c) => !mapShades[c.id] && !hasValue(c.shadePrefix));

export const ColorCollections: React.FC = () => {
  usePageMeta(
    "MAP Shade Library: Shade Codes for Microcement, Lime & Metallic Finishes | Madio Architectural Plasters",
    `${totalShadesShown} coded shades on screen across ${carded.length} Madio Architectural Plasters finishes: ${carded.map((c) => `${c.name} (${c.shadePrefix})`).join(", ")}. Physical shade cards in Kondapur, Hyderabad.`,
    { jsonLd: [breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "Shade library", path: "/map/colors" }])] }
  );

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="Shade library"
        title={<>{totalShadesShown} shades, <span className="italic text-brand-gold">by code</span></>}
        lead="Read from our printed shade cards, so you can shortlist by code from your desk. Screens cannot show the depth of a plaster: choose the final shade from the physical card or a sample board."
        aside={
          <nav aria-label="Jump to a finish" className="flex flex-wrap gap-2 lg:justify-end">
            {carded.map((c) => (
              <a key={c.id} href={`#${c.id}`} className="px-3 py-2 text-xs border border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black transition-colors">
                {c.name}
              </a>
            ))}
          </nav>
        }
      />

      <div className={`${container} py-16 lg:py-20 space-y-20`}>
        {carded.map((c) => {
          const total = parseInt(c.shadesCount);
          const shown = shadesShown(c.id);
          return (
            <section key={c.id} id={c.id} className="scroll-mt-28" aria-labelledby={`s-${c.id}`}>
              <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
                <div>
                  <h2 id={`s-${c.id}`} className="font-serif font-light text-3xl md:text-4xl text-brand-black">{c.name}</h2>
                  <p className="text-sm text-brand-grey mt-1">
                    {c.tagline}. {shown < total ? `${shown} of ${total} shades shown` : `${shown} shades`}, {c.shadePrefix}.
                  </p>
                </div>
                <Link to={collectionPath(c.id)} className="shrink-0 inline-flex items-center gap-2 text-sm text-brand-black hover:text-brand-gold transition-colors">
                  Data sheet <ArrowRight size={14} />
                </Link>
              </div>
              <ShadeCard groups={mapShades[c.id]} dense />
            </section>
          );
        })}

        <section aria-labelledby="other-ranges">
          <h2 id="other-ranges" className="font-serif font-light text-3xl md:text-4xl text-brand-black">Other ranges</h2>
          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-10">
            <dl className="border-t border-black/15">
              {byCode.map((c) => (
                <div key={c.id} className="flex justify-between gap-6 py-4 border-b border-black/10 text-[15px]">
                  <dt>
                    <Link to={collectionPath(c.id)} className="text-brand-black hover:text-brand-gold">{c.name}</Link>
                  </dt>
                  <dd className="text-brand-grey text-right">{c.shadesCount}, {c.shadePrefix}</dd>
                </div>
              ))}
            </dl>
            <div className="border-t border-black/15 pt-4 text-[15px] text-brand-grey leading-relaxed">
              <p>
                {toOrder.map((c, i) => (
                  <React.Fragment key={c.id}>
                    {i > 0 && (i === toOrder.length - 1 ? " and " : ", ")}
                    <Link to={collectionPath(c.id)} className="text-brand-black hover:text-brand-gold">{c.name}</Link>
                  </React.Fragment>
                ))}{" "}
                are matched to your reference on a sample board.
              </p>
              <a
                href={whatsappLink("Hello Madio Architectural Plasters, please send me your shade cards.")}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-block text-sm text-brand-black border-b border-brand-gold pb-1 hover:text-brand-gold transition-colors"
              >
                Ask for the physical cards
              </a>
            </div>
          </div>
        </section>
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
