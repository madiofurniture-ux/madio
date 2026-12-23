import React, { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, X } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { familyByCollection, type MaterialFamily } from "../data/materialFamilies";
import {
  collectionPath,
  collectionsData,
  finishesInFamily,
  galleryPhotos,
  materialFamilies,
  type Collection,
} from "../components/map/mapData";
import { FinishCard, MapEnquiryBand, MapPageIntro, container, eyebrowCls, h2Cls } from "../components/map/MapUI";

interface Shot {
  key: string;
  src: string;
  finish: Collection;
  family: MaterialFamily;
}

// The photo wall uses each finish's remaining photos, the ones not shown on
// the landing, index, finish or colour pages.
const shots: Shot[] = collectionsData.flatMap((c) =>
  galleryPhotos(c).map((src, i) => ({ key: `${c.id}-${i}`, src, finish: c, family: familyByCollection[c.id] }))
);

const isFamily = (v: string | null): v is MaterialFamily => !!v && materialFamilies.some((f) => f.id === v);

export const TextureGallery: React.FC = () => {
  usePageMeta(
    "Texture Gallery: Lime Plaster, Microcement & Metallic Finishes | Madio Architectural Plasters",
    "A photo gallery of Madio Architectural Plasters (MAP) surfaces, browsable by material: lime plasters, microcement, mineral stone, metallics and pearl, decorative textures and facade finishes. Samples at the Kondapur Experience Center.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio Architectural Plasters", path: "/map" },
          { name: "Texture Gallery", path: "/map/gallery" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ImageGallery",
          name: "Madio Architectural Plasters texture gallery",
          url: absoluteUrl("/map/gallery"),
          image: shots.slice(0, 12).map((s) => ({
            "@type": "ImageObject",
            contentUrl: absoluteUrl(s.src),
            name: `${s.finish.name}, ${s.finish.tagline}`,
          })),
        },
      ],
    }
  );

  const [params, setParams] = useSearchParams();
  const param = params.get("material");
  const active: MaterialFamily | "all" = isFamily(param) ? param : "all";
  const [open, setOpen] = useState<Shot | null>(null);

  const setActive = (v: MaterialFamily | "all") => {
    const next = new URLSearchParams(params);
    if (v === "all") next.delete("material");
    else next.set("material", v);
    setParams(next, { replace: true });
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const visible = useMemo(() => (active === "all" ? shots : shots.filter((s) => s.family === active)), [active]);
  const families = active === "all" ? materialFamilies : materialFamilies.filter((f) => f.id === active);
  const activeInfo = materialFamilies.find((f) => f.id === active);

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="Texture gallery"
        title={<>Surfaces, <span className="italic text-brand-gold">up close</span></>}
        lead="Photographs of MAP finishes, browsable by what they are made of. Tap a photo to see it large and jump to that finish's specification."
      />

      {/* Filter bar */}
      <div className="sticky top-[64px] z-30 bg-warm-white/95 backdrop-blur border-b border-black/10">
        <div className={`${container} flex gap-2 overflow-x-auto py-4`} role="group" aria-label="Filter by material">
          {[{ id: "all" as const, label: "All materials" }, ...materialFamilies].map((f) => (
            <button
              key={f.id}
              type="button"
              aria-pressed={active === f.id}
              onClick={() => setActive(f.id)}
              className={`shrink-0 px-4 py-2.5 text-[10px] uppercase tracking-[0.2em] border transition-colors ${
                active === f.id ? "bg-charcoal text-white border-charcoal" : "border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Photo wall */}
      <section className={`${container} py-16 lg:py-20`} aria-label="Photo wall">
        {activeInfo && <p className="text-base md:text-lg text-brand-grey leading-relaxed max-w-2xl mb-10">{activeInfo.blurb}</p>}
        {visible.length > 0 ? (
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 [&>*]:mb-6">
            {visible.map((s) => (
              <button
                key={s.key}
                type="button"
                onClick={() => setOpen(s)}
                className="group relative block w-full break-inside-avoid overflow-hidden bg-[#EBE6DC] text-left"
                aria-label={`View ${s.finish.name} photo large`}
              >
                <img
                  src={s.src}
                  alt={`${s.finish.name}, ${s.finish.tagline.toLowerCase()} by Madio Architectural Plasters`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 p-5 bg-gradient-to-t from-charcoal/80 to-transparent text-white opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-500">
                  <span className="block text-[10px] uppercase tracking-[0.25em] text-brand-gold">{s.finish.tagline}</span>
                  <span className="block font-serif font-light text-xl mt-1">{s.finish.name}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="border border-dashed border-black/20 p-12 text-center">
            <p className="font-serif font-light text-2xl text-brand-black">Photos coming soon</p>
            <p className="text-sm text-brand-grey mt-3">
              Licensed photos for this material are on their way. The finishes are below, and the real boards are at the
              Experience Center.
            </p>
          </div>
        )}
      </section>

      {/* Every finish by material */}
      <section className="py-20 lg:py-28 bg-white border-t border-black/10" aria-labelledby="by-material">
        <div className={container}>
          <div className="max-w-2xl mb-14 reveal-on-scroll">
            <span className={eyebrowCls}>The full range</span>
            <h2 id="by-material" className={`${h2Cls} text-brand-black mt-5`}>
              Every finish, <span className="italic text-brand-gold">by material</span>
            </h2>
          </div>
          <div className="space-y-16">
            {families.map((f) => (
              <div key={f.id}>
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-black/10 pb-4 mb-8">
                  <h3 className="font-serif font-light text-3xl text-brand-black">{f.label}</h3>
                  <p className="text-sm text-brand-grey leading-relaxed md:max-w-md md:text-right">{f.blurb}</p>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {finishesInFamily(f.id).map((c) => (
                    <FinishCard key={c.id} c={c} slot={1} showSummary={false} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <MapEnquiryBand
        eyebrow="Seen one you like?"
        title={<>Get a board of it <span className="italic text-brand-gold">for your site</span></>}
        body="Tell us which surface caught your eye and where it is going. We prepare a mock-up board in your shade, or show you the real finish at the Experience Center."
        whatsappText="Hello Madio Architectural Plasters, I saw a finish in your texture gallery and would like a sample."
      />

      {/* Lightbox */}
      {open && (
        <div
          className="fixed inset-0 z-[60] bg-charcoal/95 flex items-center justify-center p-4 md:p-10"
          role="dialog"
          aria-modal="true"
          aria-label={`${open.finish.name} photo`}
          onClick={() => setOpen(null)}
        >
          <div className="relative w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 bg-warm-white max-h-[92vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="absolute top-3 right-3 z-10 p-2 bg-white/90 text-brand-black hover:text-brand-gold"
              aria-label="Close"
            >
              <X size={20} />
            </button>
            <div className="lg:col-span-8 bg-charcoal flex items-center justify-center">
              <img src={open.src} alt={`${open.finish.name} by Madio Architectural Plasters`} className="w-full h-full max-h-[80vh] object-contain" />
            </div>
            <div className="lg:col-span-4 p-8 flex flex-col">
              <span className={eyebrowCls}>{materialFamilies.find((f) => f.id === open.family)?.label}</span>
              <h2 className="font-serif font-light text-4xl text-brand-black mt-4">{open.finish.name}</h2>
              <p className="text-[11px] uppercase tracking-[0.2em] text-brand-gold mt-2">{open.finish.tagline}</p>
              <p className="text-sm text-brand-grey leading-relaxed mt-6 line-clamp-6">{open.finish.description}</p>
              <div className="mt-auto pt-8 flex flex-col gap-3">
                <Link to={collectionPath(open.finish.id)} className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] bg-charcoal text-white hover:bg-brand-gold hover:text-charcoal transition-colors">
                  View finish <ArrowRight size={14} />
                </Link>
                <Link to={`/contact?source=map&collection=${open.finish.id}`} className="inline-flex items-center justify-center px-7 py-4 text-[11px] uppercase tracking-[0.2em] border border-charcoal/80 text-brand-black hover:bg-charcoal hover:text-white transition-colors">
                  Request a sample
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
