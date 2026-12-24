import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  dwSystems,
  getCategoryMeta,
  getCategoryPhotos,
  getSystemById,
  isDWCategoryId,
  systemsInFamily,
} from "../data/doorsWindows";
import type { DWCategoryPhoto } from "../data/doorsWindows";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { imperialOf } from "../lib/units";
import { systemFaqs } from "../data/dwSystemFaqs";
import { FaqSection } from "../components/FaqSection";
import { ExperienceCenterBand } from "../components/ExperienceCenterBand";
import { DW_BASE, dwApplicationGroups, resourcesForSystem, dwResources } from "../data/dwArchitect";
import { ConsultBand, SystemThumb } from "../components/dw/DWUI";
import { CopyBlock } from "../components/CopyBlock";
import { FrameEnvelope, PartitionPlan, ShutterDrawing, SystemRow, WeightCheck, dwSpecClause } from "../components/dw/DWTech";
import { Elevation, elevationFor } from "../components/dw/Elevation";
import { responsiveImg } from "../lib/image";

const DW_ACCENT = "#C5A059";

// Category slugs from the earlier HL-named catalogue, replaced by the 2026
// range. Old links land on the systems overview instead of the home page.
const LEGACY_SLUGS = new Set([
  // The 2026 range, replaced in Dec 2026.
  "slidefold",
  "vista-32",
  "monoslim",
  "breeze-35",
  "zephyr-29",
  "phantom",
  "titan-40",
  "casement-40",
  "casement-52",
  "hl-vista-slim",
  "hl-50-casement-door",
  "hl-retro-gulf-slim",
  "hl-ultra-slim",
  "hl-eco-gulf-slim",
  "hl-elite-gulf-slim",
  "glass-partitions-doors",
  "casement-windows-openable",
  "sliding-folding-bifold",
]);

// On-request state — used for the 6 categories pending full client
// specification. Shows the one confirmed real data point instead of
// inventing specs, matching the pattern used for un-populated Furniture
// categories. Once the client has uploaded photos via /admin/upload for a
// category like this, `photos` replaces the empty placeholder area with a
// real grid — same pattern Bar Chairs uses in Furniture once it has real
// photos — while the rest (confirmed note, enquire CTA) stays, since full
// specs still aren't confirmed even once reference photos exist.
const ComingSoonState: React.FC<{
  categoryId: string;
  confirmedNote?: string;
  panelConfigs?: string[];
  photos?: DWCategoryPhoto[];
}> = ({ categoryId, confirmedNote, panelConfigs, photos = [] }) => (
  <div className="py-24 text-center max-w-xl mx-auto">
    {photos.length > 0 && (
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-14 text-left">
        {photos.map((p) => (
          <div key={p.productCode} className="relative aspect-square overflow-hidden bg-[#EBE8E2] border border-[#EBE8E2]">
            <img {...responsiveImg(p.secureUrl, "(min-width: 1024px) 33vw, 50vw", 600)} alt={p.productCode} loading="lazy" className="w-full h-full object-cover" />
            <span className="absolute bottom-2 left-2 text-[8px] font-mono text-white bg-black/50 px-1.5 py-0.5 tracking-wider">
              {p.productCode}
            </span>
          </div>
        ))}
      </div>
    )}

    <div className="w-8 h-[2px] mx-auto mb-8" style={{ backgroundColor: DW_ACCENT }} />

    {(confirmedNote || (panelConfigs && panelConfigs.length > 0)) && (
      <div className="bg-[#F4F1EA] border border-[#EBE8E2] px-6 py-5 mb-10 text-left">
        <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-medium block mb-3" style={{ color: DW_ACCENT }}>
          Available configurations
        </span>
        {confirmedNote && (
          <p className="text-xs text-[#6B6B6B] font-light leading-relaxed mb-3">{confirmedNote}</p>
        )}
        {panelConfigs && panelConfigs.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {panelConfigs.map((cfg) => (
              <span
                key={cfg}
                className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 border text-[#121212] border-[#EBE8E2] bg-white"
              >
                {cfg}
              </span>
            ))}
          </div>
        )}
      </div>
    )}

    <p className="text-xs text-[#6B6B6B] font-light max-w-xs mx-auto mb-10 leading-relaxed">
      {photos.length > 0
        ? "Ask us for sizes, options and pricing for this system."
        : "Details for this system are shared on request. Tell us about your project and we will send sizes, options and pricing."}
    </p>
    <Link
      to={`${DW_BASE}/consultation?system=${categoryId}`}
      className="inline-flex items-center space-x-2 px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium text-white transition-opacity hover:opacity-90"
      style={{ backgroundColor: DW_ACCENT }}
    >
      <span>Enquire</span>
      <ArrowRight size={12} />
    </Link>
  </div>
);

export const DoorsWindowsDetail: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const meta = category && isDWCategoryId(category) ? getCategoryMeta(category) : undefined;
  const system = category ? getSystemById(category) : undefined;
  const clientPhotos = category && isDWCategoryId(category) ? getCategoryPhotos(category) : [];

  usePageMeta(
    meta
      ? `${meta.name} | ${system ? `${system.tagline} | ` : ""}Madio Doors & Windows`
      : "Madio Doors & Windows",
    system
      ? `${system.name}, ${system.tagline.toLowerCase()}: ${system.specRows.slice(0, 4).map((r) => `${r.label.toLowerCase()} ${r.value}`).join(", ")}. Madio Doors & Windows, Hyderabad.`
      : meta?.description ?? "Architectural aluminium systems from Madio Doors & Windows.",
    meta
      ? {
          image: system?.images[0] ?? system?.visual?.src,
          jsonLd: [
            breadcrumbJsonLd([
              { name: "Doors & Windows", path: DW_BASE },
              { name: "Architectural Systems", path: `${DW_BASE}/systems` },
              { name: meta.name, path: `${DW_BASE}/${meta.id}` },
            ]),
            ...(system
              ? [
                  {
                    "@context": "https://schema.org",
                    "@type": "Product",
                    name: system.name,
                    description: system.description,
                    category: "Aluminium doors and windows",
                    brand: { "@type": "Brand", name: "Madio Doors & Windows" },
                    url: absoluteUrl(`${DW_BASE}/${system.id}`),
                    ...(system.images[0] ? { image: system.images[0] } : {}),
                    additionalProperty: system.specRows.map((r) => ({ "@type": "PropertyValue", name: r.label, value: r.value })),
                  },
                  ...(meta.isPopulated ? [faqJsonLd(systemFaqs(system))] : []),
                ]
              : []),
          ],
        }
      : { noindex: true },
  );

  if (category && LEGACY_SLUGS.has(category)) {
    return <Navigate to={`${DW_BASE}/systems`} replace />;
  }
  // Unknown slug → redirect to landing
  if (!category || !isDWCategoryId(category) || !meta) {
    return <Navigate to="/doors-windows" replace />;
  }

  const isPartition = system?.family === "glass-partitions";
  const photo = system?.images[0];
  const illustration = !photo ? system?.visual : undefined;
  const groups = system ? dwApplicationGroups.filter((g) => g.systemIds.includes(system.id)) : [];
  const related = system
    ? [
        ...dwSystems.filter((x) => x.id !== system.id && groups.some((g) => g.systemIds.includes(x.id))),
        ...dwSystems.filter((x) => x.id !== system.id),
      ]
        .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i)
        .slice(0, 3)
    : [];
  const drawable = !!system && !isPartition;
  const hasRollers = !!system?.specs.loadCapacity && !!system.specs.glassThickness;
  const keyRows = system
    ? isPartition
      ? system.specRows.filter((r) => /depth|^profile$|glazing|glass type|special/i.test(r.label))
      : system.specRows.filter((r) => /max shutter|^shutter|interlock|glass|roller cap|load bearing|wind/i.test(r.label))
    : [];

  if (!meta.isPopulated || !system) {
    return (
      <div className="bg-[#F4F1EA]">
        <section className="pt-36 pb-4 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <Link to={`${DW_BASE}/systems`} className="inline-flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#121212] transition-colors mb-8">
              <ArrowLeft size={14} /> All systems
            </Link>
            <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] leading-tight">{meta.name}</h1>
            <p className="mt-4 text-base text-[#6B6B6B] leading-relaxed max-w-xl">{meta.description}</p>
          </div>
        </section>
        <ComingSoonState categoryId={meta.id} confirmedNote={meta.confirmedNote} panelConfigs={meta.panelConfigs} photos={clientPhotos} />
        <ConsultBand system={meta.id} />
      </div>
    );
  }

  return (
    <div className="bg-[#F4F1EA]">
      {/* ── Header ── */}
      <section className="pt-32 lg:pt-36 pb-14 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <Link to={`${DW_BASE}/systems`} className="inline-flex items-center gap-2 text-sm text-[#6B6B6B] hover:text-[#121212] transition-colors mb-8">
            <ArrowLeft size={14} /> All systems
          </Link>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-5">
              <p className="text-sm text-[#6B6B6B]">{system.tagline}</p>
              <h1 className="mt-2 text-4xl md:text-6xl font-serif font-light text-[#121212] leading-[1.05]">{system.name}</h1>
              <p className="mt-6 text-base md:text-[17px] text-[#6B6B6B] leading-relaxed">{system.description}</p>
              {system.bestFor && <p className="mt-4 text-[15px] text-[#121212] leading-relaxed">For {system.bestFor.charAt(0).toLowerCase() + system.bestFor.slice(1)}</p>}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`${DW_BASE}/consultation?system=${system.id}`}
                  className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.18em] bg-[#121212] text-white hover:bg-[#C5A059] hover:text-[#121212] transition-colors"
                >
                  Discuss this system <ArrowRight size={13} />
                </Link>
                <a
                  href="#specification"
                  className="inline-flex items-center justify-center px-7 py-4 text-[11px] uppercase tracking-[0.18em] border border-[#121212]/80 text-[#121212] hover:bg-[#121212] hover:text-white transition-colors"
                >
                  Specification text
                </a>
              </div>
            </div>
            <figure className="lg:col-span-7">
              <div className={`relative aspect-[4/3] overflow-hidden ${photo || illustration ? "bg-[#EBE8E2]" : "bg-white border border-black/10"}`}>
                {photo || illustration ? (
                  <img
                    {...responsiveImg(photo ?? illustration!.src, "(min-width: 1024px) 58vw, 100vw", 1200)}
                    alt={photo ? system.name : illustration!.alt}
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <Elevation
                    type={elevationFor(system.id, system.family)}
                    title={`${system.name} elevation`}
                    heightLabel={system.specs.maxHeight && `up to ${system.specs.maxHeight}`}
                    noteLabel={system.specs.interlock && `${system.specs.interlock} interlock`}
                    className="w-full h-full p-10 text-[#121212]/80"
                  />
                )}
              </div>
              <figcaption className="mt-2 text-xs text-[#6B6B6B]">
                {photo
                  ? `${system.name}.`
                  : illustration
                    ? "Illustration from the Madio Doors & Windows catalogue."
                    : "Front elevation, drawn to show how the system opens. Not to scale."}
              </figcaption>
            </figure>
          </div>
          {keyRows.length > 1 && (
            <dl className="mt-12 flex flex-wrap border-y border-black/15">
              {keyRows.map((r) => (
                <div key={r.label} className="flex-1 basis-[45%] md:basis-[150px] py-5 pr-5">
                  <dt className="text-xs text-[#6B6B6B]">{r.label.replace("Max Shutter", "Largest shutter").replace("Height", "height").replace("Width", "width")}</dt>
                  <dd className="mt-1.5 font-serif text-2xl font-light text-[#121212]">{r.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* ── Size, weight and frame, to scale ── */}
      {drawable && (
        <section className="bg-white border-y border-black/10 py-16 lg:py-24 px-6 md:px-12" aria-labelledby="to-scale">
          <div className="max-w-7xl mx-auto">
            <h2 id="to-scale" className="text-3xl md:text-5xl font-serif font-light text-[#121212]">Size, to scale</h2>
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
              <div className={hasRollers ? "lg:col-span-4" : "lg:col-span-6"}>
                <ShutterDrawing system={system} />
              </div>
              <div className={hasRollers ? "lg:col-span-3" : "lg:col-span-5 lg:col-start-8"}>
                <FrameEnvelope system={system} />
              </div>
              {hasRollers && (
                <div className="lg:col-span-5">
                  <WeightCheck key={system.id} system={system} />
                </div>
              )}
            </div>
          </div>
        </section>
      )}
      {isPartition && (
        <section className="bg-white border-y border-black/10 py-16 lg:py-24 px-6 md:px-12" aria-labelledby="plan">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6">
              <PartitionPlan system={system} />
            </div>
            <div className="lg:col-span-5 lg:col-start-8">
              <h2 id="plan" className="text-3xl md:text-5xl font-serif font-light text-[#121212]">In plan</h2>
              <p className="mt-5 text-base text-[#6B6B6B] leading-relaxed">
                {/double/i.test(system.tagline)
                  ? "Two panes sit near the faces of the frame, which leaves a clear space between them."
                  : "One pane sits in the frame, so the partition stays light and the profile does the visual work."}{" "}
                Compare it with the other seven partition systems below before you fix the wall thickness on plan.
              </p>
              <ul className="mt-8 border-t border-black/15">
                {systemsInFamily("glass-partitions").map((p) => (
                  <li key={p.id} className="border-b border-black/10">
                    {p.id === system.id ? (
                      <span className="flex justify-between py-3 text-sm text-[#C5A059]">
                        <span>{p.name.replace("Madio ", "")}</span>
                        <span>{p.tagline}</span>
                      </span>
                    ) : (
                      <Link to={`${DW_BASE}/${p.id}`} className="flex justify-between py-3 text-sm text-[#121212] hover:text-[#C5A059] transition-colors">
                        <span>{p.name.replace("Madio ", "")}</span>
                        <span className="text-[#6B6B6B]">{p.tagline}</span>
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      )}

      {/* ── Specification ── */}
      <section id="specification" className="scroll-mt-20 py-16 lg:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212]">Technical data</h2>
            <dl className="mt-8 border-t border-black/15 text-[15px]">
              {[...system.specRows.filter((r) => !/warranty/i.test(r.label)), { label: "Warranty", value: `${system.specs.warranty}, recorded at handover` }].map((r) => (
                <div key={r.label} className="flex justify-between gap-6 py-3.5 border-b border-black/10">
                  <dt className="text-[#6B6B6B]">{r.label}</dt>
                  <dd className="text-[#121212] text-right">
                    {r.value}
                    {imperialOf(r.value) && <span className="block text-xs text-[#6B6B6B]">{imperialOf(r.value)}</span>}
                  </dd>
                </div>
              ))}
            </dl>
            {groups.length > 0 && (
              <p className="mt-6 text-sm text-[#6B6B6B] leading-relaxed">
                Part of our {groups.map((g) => g.title.toLowerCase()).join(" and ")} range.
              </p>
            )}
          </div>
          <div className="lg:col-span-7">
            <h2 className="text-2xl md:text-3xl font-serif font-light text-[#121212]">For your specification</h2>
            <p className="mt-3 mb-6 text-base text-[#6B6B6B] leading-relaxed">
              Copy the clause into your door and window schedule and fill in the brackets.
            </p>
            <CopyBlock text={dwSpecClause(system)} label={`${system.name} clause`} />
            <h3 className="mt-10 text-xl font-serif font-light text-[#121212]">Drawings and documents</h3>
            <ul className="mt-4 border-t border-black/15">
              {[dwResources[0], ...resourcesForSystem(system.id)].map((r) => (
                <li key={r.id} className="border-b border-black/10 py-3 flex items-center justify-between gap-4 text-sm">
                  <span className="text-[#121212]">{r.title}</span>
                  {r.file ? (
                    <a href={r.file} download className="text-[#C5A059] hover:text-[#121212]">Download</a>
                  ) : (
                    <Link to={`${DW_BASE}/consultation?system=${system.id}&resource=${encodeURIComponent(r.title)}`} className="text-[#C5A059] hover:text-[#121212] whitespace-nowrap">
                      Ask for it
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ── Related systems ── */}
      <section className="border-t border-black/10 bg-white py-16 lg:py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between gap-6 border-b border-black/15 pb-6">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212]">Compare with</h2>
            <Link to={`${DW_BASE}/systems`} className="text-sm text-[#121212] hover:text-[#C5A059] inline-flex items-center gap-2">
              All systems <ArrowRight size={14} />
            </Link>
          </div>
          {related.map((r) => (
            <SystemRow key={r.id} system={r} thumb={<SystemThumb system={r} />} />
          ))}
          <p className="mt-8 text-sm text-[#6B6B6B]">
            Finishing the walls around the opening?{" "}
            <Link to="/map/products" className="text-[#121212] underline decoration-[#C5A059] underline-offset-4 hover:text-[#C5A059]">
              See the Madio Architectural Plasters finishes
            </Link>
            .
          </p>
        </div>
      </section>

      <FaqSection items={systemFaqs(system)} eyebrow="Specifier questions" title={<>About the {system.name.replace("Madio ", "")}</>} />

      <ExperienceCenterBand product={`the ${meta.name}`} brand="Madio Doors and Windows" />

      <ConsultBand system={meta.id} />
    </div>
  );
};
