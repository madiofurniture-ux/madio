import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { X, ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { collectionPath } from "../components/map/mapData";
import { MapEnquiryBand, MapPageIntro, container, eyebrowCls } from "../components/map/MapUI";

const stencilModules = import.meta.glob<{ default: string }>(
  "../assets/stencils/ASN*.png",
  { eager: true }
);

function resolveImg(code: string): string {
  const key = Object.keys(stencilModules).find((k) =>
    k.endsWith(`/${code}.png`)
  );
  return key ? stencilModules[key].default : "";
}

const STENCIL_CODES: string[] = [
  "ASN1","ASN2","ASN3","ASN4","ASN5","ASN6","ASN7","ASN8","ASN9","ASN10",
  "ASN11","ASN12","ASN13","ASN14","ASN15","ASN16","ASN17","ASN18","ASN19","ASN20",
  "ASN21","ASN22","ASN23","ASN24","ASN25","ASN26","ASN27","ASN28","ASN29","ASN30",
  "ASN31","ASN32","ASN33","ASN34","ASN35","ASN36","ASN37","ASN38","ASN39","ASN40",
  "ASN41","ASN42","ASN43","ASN44","ASN45","ASN46","ASN47","ASN48","ASN49","ASN50",
  "ASN51","ASN52","ASN53","ASN54","ASN55","ASN56","ASN57","ASN58","ASN59","ASN60",
  "ASN61","ASN62","ASN63","ASN64","ASN65","ASN66","ASN67","ASN68","ASN69","ASN70",
  "ASN71","ASN72","ASN73","ASN74","ASN75","ASN76",
  /* ASN77 does not exist — intentionally skipped */
  "ASN78","ASN79","ASN80",
  "ASN81","ASN82","ASN83","ASN84","ASN85","ASN86","ASN87","ASN88","ASN89","ASN90",
  "ASN91","ASN92","ASN93","ASN94","ASN95","ASN96","ASN97","ASN98","ASN99","ASN100",
  "ASN101","ASN102","ASN103","ASN104","ASN105","ASN106","ASN107","ASN108","ASN109",
  "ASN110","ASN111","ASN112",
];

const stencils = STENCIL_CODES.map((code) => ({ code, img: resolveImg(code) }));

export const Stencils: React.FC = () => {
  usePageMeta(
    `${stencils.length} Decorative Wall Stencil Designs (ASN) | Madio Architectural Plasters`,
    `Browse all ${stencils.length} ASN decorative wall stencil designs from Madio Architectural Plasters (MAP), Hyderabad, to pattern feature walls with Pearl Burst and other MAP finishes. Ask for a design by its ASN code.`,
    {
      jsonLd: [
        breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "Stencils", path: "/map/stencils" }]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "MAP decorative wall stencils",
          numberOfItems: stencils.length,
          itemListElement: stencils.slice(0, 30).map((s, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: `Stencil ${s.code}`,
            image: s.img ? absoluteUrl(s.img) : undefined,
          })),
        },
      ],
    }
  );

  const [open, setOpen] = useState<{ code: string; img: string } | null>(null);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="Stencil library"
        title={<>Pattern, <span className="italic text-brand-gold">by the wall</span></>}
        lead={`${stencils.length} decorative wall stencil designs, each with its own ASN code. Laid over a MAP base coat, a stencil turns a plain finish into a patterned feature wall. Note the codes you like and we will show them to you on a board.`}
        aside={
          <div className="border border-black/10 bg-white p-6">
            <span className={eyebrowCls}>Pairs well with</span>
            <p className="font-serif font-light text-2xl text-brand-black mt-3">Pearl Burst</p>
            <p className="text-sm text-brand-grey leading-relaxed mt-2">
              Its published tools include stencils for patterned designs over a base coat.
            </p>
            <Link to={collectionPath("pearl-burst")} className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors">
              View Pearl Burst <ArrowRight size={13} />
            </Link>
          </div>
        }
      />

      <section className={`${container} py-16 lg:py-24`} aria-label="Stencil designs">
        <ul className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 xl:grid-cols-8 gap-px bg-black/10 border border-black/10">
          {stencils.map((s) => (
            <li key={s.code} className="bg-white">
              <button
                type="button"
                onClick={() => setOpen(s)}
                className="group block w-full p-3 text-center"
                aria-label={`View stencil ${s.code} large`}
              >
                <span className="block aspect-square overflow-hidden">
                  <img
                    src={s.img}
                    alt={`MAP decorative wall stencil ${s.code}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-[1.06]"
                  />
                </span>
                <span className="block mt-2 text-[10px] uppercase tracking-[0.2em] text-brand-grey group-hover:text-brand-gold transition-colors">{s.code}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <MapEnquiryBand
        eyebrow="Choosing a pattern"
        title={<>Send us your <span className="italic text-brand-gold">ASN codes</span></>}
        body="Share the codes you have shortlisted, the wall size and the finish underneath. We will advise on scale and placement and show the pattern on a sample board."
        whatsappText="Hello Madio Architectural Plasters, I'd like to use these stencil designs: "
      />

      {open && (
        <div className="fixed inset-0 z-[60] bg-charcoal/95 flex items-center justify-center p-6" role="dialog" aria-modal="true" aria-label={`Stencil ${open.code}`} onClick={() => setOpen(null)}>
          <div className="relative bg-warm-white p-8 max-w-lg w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen(null)} className="absolute top-3 right-3 p-2 text-brand-grey hover:text-brand-black" aria-label="Close">
              <X size={18} />
            </button>
            <img src={open.img} alt={`MAP decorative wall stencil ${open.code}`} className="w-full max-h-[420px] object-contain" />
            <span className="mt-6 text-sm uppercase tracking-[0.25em] text-brand-gold">{open.code}</span>
            <Link
              to={`/contact?source=map&collection=stencil-${open.code.toLowerCase()}`}
              className="mt-6 inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] bg-charcoal text-white hover:bg-brand-gold hover:text-charcoal transition-colors"
            >
              Enquire about {open.code} <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};
