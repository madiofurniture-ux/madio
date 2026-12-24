import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  dwOpeningSystems,
  dwSystems,
  getSystemById,
  getSystemComparison,
  dwPerformanceHighlights,
  dwMinInterlock,
  dwAsset,
  systemsInFamily,
  DW_WARRANTY,
} from "../data/doorsWindows";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { dwFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { SlidingWindow3D } from "../components/dw/SlidingWindow3D";
import { DW_BASE, DW_POSITIONING, dwApplicationGroups, dwProjects } from "../data/dwArchitect";
import { ConsultBand, DataTable, SystemThumb } from "../components/dw/DWUI";
import { RangeToScale, SystemFinder } from "../components/dw/DWTech";
import { ProjectSteps } from "../components/PeopleAndProcess";
import { responsiveImg } from "../lib/image";
import dwLogo from "../assets/brand/madio-doors-windows-logo-gold.webp";

// Official logo from the "MADIO Brand Logos (Official)" folder (see assets/brand/README.md).
// The hero is a Madio installation (Madio Portfolio 2026 deck), not a render.
const heroPhoto = dwAsset("project-luxury-residence-sliding");

const heroFigures = [
  { figure: "6.0 × 3.5 m", label: "largest single shutter" },
  { figure: dwMinInterlock, label: "slimmest interlock" },
  { figure: "3.8 kPa", label: "highest wind load rating" },
  { figure: "38 mm", label: "deepest glass we frame" },
];

const linkCls = "inline-flex items-center gap-2 text-sm text-[#121212] hover:text-[#C5A059] transition-colors";

export const DoorsWindows: React.FC = () => {
  usePageMeta(
    "Aluminium Windows & Doors in Hyderabad | Madio Doors & Windows",
    `${dwSystems.length} aluminium systems with published sizes, glass ranges and wind loads: sliding, casement, folding and glass partitions, measured and installed across Hyderabad, with a ${DW_WARRANTY.replace(" Years", "-year")} warranty per system.`,
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "Doors & Windows", path: DW_BASE },
        ]),
        faqJsonLd(dwFaqs),
      ],
    }
  );

  const comparisonRows = getSystemComparison();
  const families = dwApplicationGroups
    .map((g) => ({ ...g, systems: g.systemIds.map(getSystemById).filter((s) => !!s) }))
    .filter((g) => g.systems.length > 0);
  const installed = dwProjects.filter((p) => !p.isInspiration && p.photos.length > 0).slice(0, 2);

  return (
    <div className="bg-[#F4F1EA]">
      {/* ── Hero ── */}
      <section className="relative min-h-[92svh] flex items-end bg-[#121212] overflow-hidden pt-32">
        {heroPhoto && (
          <img
            {...responsiveImg(heroPhoto, "100vw", 1920)}
            alt="Madio slim sliding doors installed in a residence"
            fetchPriority="high"
            className="absolute inset-0 w-full h-full object-cover"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/55 to-[#121212]/45" />
        <div className="relative w-full px-6 md:px-12">
          <div className="max-w-7xl mx-auto text-white">
            <img src={dwLogo} alt="Madio Doors & Windows" width={1200} height={320} className="w-44 md:w-56 h-auto" />
            <h1 className="mt-10 text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.05] max-w-4xl">
              Aluminium doors and windows, <span className="italic text-[#C5A059]">engineered to the opening</span>
            </h1>
            <p className="mt-6 text-base md:text-lg text-[#EBE8E2] leading-relaxed max-w-xl">
              {DW_POSITIONING.support}
            </p>
            <div className="mt-9 flex flex-col sm:flex-row gap-3">
              <Link
                to={`${DW_BASE}/systems`}
                className="inline-flex justify-center px-8 py-4 text-[11px] uppercase tracking-[0.18em] bg-[#C5A059] text-[#121212] hover:bg-white transition-colors"
              >
                See the systems
              </Link>
              <Link
                to={`${DW_BASE}/consultation`}
                className="inline-flex justify-center px-8 py-4 text-[11px] uppercase tracking-[0.18em] border border-white/70 text-white hover:bg-white hover:text-[#121212] transition-colors"
              >
                Discuss a project
              </Link>
            </div>
            <dl className="mt-14 grid grid-cols-2 md:grid-cols-4 border-t border-white/25">
              {heroFigures.map((p) => (
                <div key={p.label} className="flex flex-col-reverse justify-end py-6 pr-4">
                  <dt className="mt-1 text-sm text-[#D8CFC0]">{p.label}</dt>
                  <dd className="text-2xl md:text-3xl font-serif font-light">{p.figure}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* ── The range, to scale ── */}
      <section className="bg-white py-20 lg:py-28 px-6 md:px-12" aria-labelledby="dw-scale">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
            <h2 id="dw-scale" className="lg:col-span-7 text-3xl md:text-5xl font-serif font-light text-[#121212] leading-tight">
              How large one shutter can go
            </h2>
            <p className="lg:col-span-5 text-base text-[#6B6B6B] leading-relaxed">
              From a compact kitchen window to a wall of glass six metres high. Pick the system by the opening, then settle glass, finish and mesh.
            </p>
          </div>
          <div className="mt-12">
            <RangeToScale />
          </div>
        </div>
      </section>

      {/* ── Finder ── */}
      <section className="py-20 lg:py-28 px-6 md:px-12" aria-label="System finder">
        <div className="max-w-7xl mx-auto">
          <SystemFinder />
        </div>
      </section>

      {/* ── Families ── */}
      <section id="systems" className="pb-20 lg:pb-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap items-end justify-between gap-6 border-b border-black/20 pb-6">
            <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212]">
              {dwSystems.length} systems, {families.length} families
            </h2>
            <Link to={`${DW_BASE}/systems`} className={linkCls}>
              All systems with their data <ArrowRight size={14} />
            </Link>
          </div>
          {families.map((f) => (
            <div key={f.id} className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 border-b border-black/10 py-9">
              <div className="md:col-span-3 aspect-[4/3] overflow-hidden bg-white border border-black/10">
                <SystemThumb system={f.systems[0]!} />
              </div>
              <div className="md:col-span-5">
                <h3 className="text-2xl md:text-3xl font-serif font-light text-[#121212]">{f.title}</h3>
                <p className="mt-3 text-[15px] text-[#6B6B6B] leading-relaxed">{f.body}</p>
                {f.id === "sliding" && (
                  <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                    <Link to={`${DW_BASE}/sliding-windows-doors`} className={`${linkCls} underline decoration-[#C5A059] underline-offset-4`}>Sliding types explained</Link>
                    <Link to={`${DW_BASE}/mosquito-mesh`} className={`${linkCls} underline decoration-[#C5A059] underline-offset-4`}>Mosquito mesh options</Link>
                  </p>
                )}
              </div>
              <ul className={`md:col-span-4 self-start ${f.systems.length > 5 ? "grid grid-cols-1 sm:grid-cols-2 gap-x-6" : ""}`}>
                {f.systems.map((s) => (
                  <li key={s!.id}>
                    <Link to={`${DW_BASE}/${s!.id}`} className="flex items-center justify-between gap-3 py-2 text-[15px] text-[#121212] hover:text-[#C5A059] transition-colors">
                      {s!.name.replace(/^Madio /, "")} <ArrowRight size={13} className="shrink-0 text-[#C5A059]" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <p className="mt-6 text-sm text-[#6B6B6B]">
            Motorised integrated blinds, metal ceilings, balcony railings and partition facades are made to order.{" "}
            <Link to={`${DW_BASE}/consultation`} className="text-[#121212] underline decoration-[#C5A059] underline-offset-4 hover:text-[#C5A059]">Ask us about them</Link>.
          </p>
        </div>
      </section>

      <SlidingWindow3D />

      {/* ── Engineering figures and comparison ── */}
      <section className="bg-white py-20 lg:py-28 px-6 md:px-12" aria-labelledby="dw-compare">
        <div className="max-w-7xl mx-auto">
          <h2 id="dw-compare" className="text-3xl md:text-5xl font-serif font-light text-[#121212]">What decides the system</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-10 border-t border-black/20 pt-8">
            {dwPerformanceHighlights.map((h) => (
              <div key={h.title}>
                <p className="text-sm text-[#6B6B6B]">{h.title}</p>
                <p className="mt-1 text-2xl md:text-3xl font-serif font-light text-[#121212]">{h.figure}</p>
                <p className="mt-3 text-[15px] text-[#6B6B6B] leading-relaxed">{h.body}</p>
              </div>
            ))}
          </div>
          <div className="mt-14">
            <DataTable
              caption={`${dwOpeningSystems.length} window and door systems compared`}
              headers={["System", "Max Height", "Max Width", "Glass", "Interlock", "Rollers", "Wind Load", "Locking", "Mosquito Net"]}
              rows={comparisonRows.map((r) => [r.system, r.maxHeight, r.maxWidth, r.glass, r.interlock, r.loadCapacity, r.windLoad, r.locking, r.net])}
            />
          </div>
          <p className="mt-4 text-sm text-[#6B6B6B] leading-relaxed">
            Figures from the Madio Doors &amp; Windows catalogue. The {systemsInFamily("glass-partitions").length} glass partitions are compared on{" "}
            <Link to={`${DW_BASE}/design-materials#partitions`} className="text-[#121212] underline decoration-[#C5A059] underline-offset-4 hover:text-[#C5A059]">design and materials</Link>.
          </p>
        </div>
      </section>

      {/* ── Installed work ── */}
      {installed.length > 0 && (
        <section className="bg-[#121212] py-20 lg:py-28 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-wrap items-end justify-between gap-6">
              <h2 className="text-3xl md:text-5xl font-serif font-light text-white">Installed by Madio</h2>
              <Link to={`${DW_BASE}/projects`} className="inline-flex items-center gap-2 text-sm text-[#C5A059] hover:text-white transition-colors">
                All projects <ArrowRight size={14} />
              </Link>
            </div>
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
              {installed.map((p) => (
                <Link key={p.slug} to={`${DW_BASE}/projects#${p.slug}`} className="group block">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#2A2A2A]">
                    <img {...responsiveImg(p.photos[0].src, "(min-width: 768px) 50vw, 100vw", 1000)} alt={p.photos[0].alt} loading="lazy" className="w-full h-full object-cover" />
                  </div>
                  <p className="mt-4 text-xl font-serif font-light text-white group-hover:text-[#C5A059] transition-colors">{p.name}</p>
                  <p className="mt-1 text-sm text-[#C4B9A8]">{p.configurations?.join(", ")}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <ProjectSteps
        eyebrow="How it is made"
        title={<>From drawing <span className="italic text-[#C5A059]">to handover</span></>}
        intro="Every opening is measured on site and made to that size."
        steps={[
          { title: "Brief and drawings", body: "Share the elevations and door schedule. We suggest a system for each opening by size, orientation and use." },
          { title: "Site measurement", body: "We measure every opening as built, since a few millimetres decide how a sliding door runs." },
          { title: "Shop drawings and quote", body: "You approve the drawings and a quotation itemised opening by opening before anything is made." },
          { title: "Production", body: "Our production partner cuts, powder coats and assembles each unit to the confirmed sizes under an ISO 9001:2015 quality system." },
          { title: "Installation and handover", body: "Trained teams fit, seal and align the units, check them with you and hand over the warranty for each system." },
        ]}
      />

      {/* ── For architects ── */}
      <section className="border-t border-black/10 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          <h2 className="lg:col-span-5 text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">Writing it into a project?</h2>
          <div className="lg:col-span-7">
            <p className="text-base text-[#6B6B6B] leading-relaxed">
              Each system page has its technical data, a drawing of the largest shutter to scale, a glass weight check and a specification clause you can copy.
            </p>
            <ul className="mt-6 border-t border-black/15">
              {[
                ["Profiles, glass, hardware and finishes", `${DW_BASE}/design-materials`],
                ["Drawings, documents and the specification guide", `${DW_BASE}/resources`],
                ["How we work with architects", `${DW_BASE}/architects`],
              ].map(([label, to]) => (
                <li key={to} className="border-b border-black/10">
                  <Link to={to} className="flex items-center justify-between gap-4 py-4 text-[#121212] hover:text-[#C5A059] transition-colors">
                    {label} <ArrowRight size={15} className="shrink-0 text-[#C5A059]" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaqSection items={dwFaqs} title={<>Doors &amp; windows, <span className="italic text-[#C5A059]">answered.</span></>} />

      <ConsultBand />
    </div>
  );
};
