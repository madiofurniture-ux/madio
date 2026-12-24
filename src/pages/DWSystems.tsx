import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { dwSystems, getCategoryMeta, getSystemById } from "../data/doorsWindows";
import { DW_BASE, dwApplicationGroups, hasPublicPage } from "../data/dwArchitect";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd, absoluteUrl } from "../lib/seo";
import { ConsultBand, DWPageHero, OpeningTypes, SectionHeading, SystemThumb } from "../components/dw/DWUI";
import { RangeToScale, SystemFinder, SystemRow } from "../components/dw/DWTech";

export const DWSystems: React.FC = () => {
  const listed = dwApplicationGroups.filter((g) => g.systemIds.some((id) => getSystemById(id)));
  const publicIds = [...new Set(dwApplicationGroups.flatMap((g) => g.systemIds))].filter(hasPublicPage);

  usePageMeta(
    "Architectural Aluminium Systems | Sliding, Casement & Large-Format | Madio Doors & Windows",
    "Aluminium sliding doors and windows, casement systems, large-format glazing, folding systems and glass partitions from Madio Doors & Windows, Hyderabad.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Doors & Windows", path: DW_BASE },
          { name: "Architectural Systems", path: `${DW_BASE}/systems` },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Madio Doors & Windows architectural systems",
          itemListElement: publicIds.map((id, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: getCategoryMeta(id)?.name,
            url: absoluteUrl(`${DW_BASE}/${id}`),
          })),
        },
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      <DWPageHero
        eyebrow="Architectural Systems"
        breadcrumb="Architectural Systems"
        title={
          <>
            Every system, <span className="italic text-[#C5A059]">with its numbers.</span>
          </>
        }
        intro={`${dwSystems.length} aluminium systems: sliding, large-format, casement, folding and glass partitions. Start with the size of your opening, or go straight to a family.`}
      >
        <nav aria-label="Applications" className="mt-10 flex flex-wrap gap-2">
          {listed.map((g) => (
            <a
              key={g.id}
              href={`#${g.id}`}
              className="text-[10px] uppercase tracking-[0.18em] font-sans border border-white/20 text-white/70 hover:border-[#C5A059] hover:text-white px-3 py-2 transition-colors"
            >
              {g.title}
            </a>
          ))}
        </nav>
      </DWPageHero>

      <section className="py-16 lg:py-20 px-6 md:px-12" aria-label="System finder">
        <div className="max-w-7xl mx-auto">
          <SystemFinder />
        </div>
      </section>

      {listed.map((g) => (
        <section key={g.id} id={g.id} className="scroll-mt-24 pb-16 lg:pb-20 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-10 border-b border-black/20 pb-6">
              <h2 className="lg:col-span-5 text-3xl md:text-4xl font-serif font-light text-[#121212]">{g.title}</h2>
              <p className="lg:col-span-7 text-sm md:text-base text-[#6B6B6B] leading-relaxed">{g.body}</p>
            </div>
            {g.systemIds.map((id) => {
              const s = getSystemById(id);
              return s ? <SystemRow key={id} system={s} thumb={<SystemThumb system={s} />} /> : null;
            })}
          </div>
        </section>
      ))}

      <section className="bg-white border-t border-black/10 py-16 lg:py-24 px-6 md:px-12" aria-labelledby="range-scale">
        <div className="max-w-7xl mx-auto">
          <h2 id="range-scale" className="text-3xl md:text-5xl font-serif font-light text-[#121212]">The range, to one scale</h2>
          <div className="mt-10">
            <RangeToScale />
          </div>
        </div>
      </section>

      <section className="border-t border-[#EBE8E2] bg-[#121212] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            dark
            eyebrow="Opening Types"
            title={
              <>
                How the systems <span className="italic text-[#C5A059]">come together.</span>
              </>
            }
            intro="Sliding, slide & fold, casement, fixed and combination openings, drawn as elevations. Every opening is configured and sized to the project after site measurement."
          />
          <OpeningTypes dark />
          <Link
            to={`${DW_BASE}/design-materials#configurations`}
            className="mt-8 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] inline-flex items-center gap-1.5"
          >
            All opening configurations <ArrowRight size={11} />
          </Link>
        </div>
      </section>

      <section className="border-t border-[#EBE8E2] py-14 px-6 md:px-12">
        <div className="max-w-7xl mx-auto text-sm text-[#6B6B6B] font-light leading-relaxed max-w-3xl">
          Motorised integrated blinds, metal ceilings, balcony railings and modular partition facades are made to order:{" "}
          <Link to={`${DW_BASE}/consultation`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            tell us what you need
          </Link>
          . Installed work is on the{" "}
          <Link to={`${DW_BASE}/projects`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            projects
          </Link>{" "}
          page. Fixed glazing, combination units and integrated insect mesh are configured within these systems. See{" "}
          <Link to={`${DW_BASE}/design-materials#configurations`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            opening configurations
          </Link>{" "}
          and{" "}
          <Link to={`${DW_BASE}/design-materials#mesh`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            insect mesh options
          </Link>
          , or go straight to{" "}
          <Link to={`${DW_BASE}/sliding-windows-doors`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            sliding windows and doors
          </Link>{" "}
          and{" "}
          <Link to={`${DW_BASE}/mosquito-mesh`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
            windows with mosquito mesh
          </Link>
          .
        </div>
      </section>

      <ConsultBand />
    </div>
  );
};
