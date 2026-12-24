import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download } from "lucide-react";
import { DW_BASE, dwResources } from "../data/dwArchitect";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";
import { ConsultBand, DWPageHero, SectionHeading } from "../components/dw/DWUI";
import { DWTechnicalGuide } from "../components/dw/DWTechnicalGuide";

const ready: { title: string; note: string; file?: string; to?: string }[] = [
  {
    title: "System data sheets",
    note: "The catalogue figures for all 19 systems, two pages. PDF.",
    file: "/resources/madio-doors-windows-technical-data.pdf",
  },
  {
    title: "Opening types catalogue",
    note: "49 window and door types drawn as elevations, with example sizes. PDF, 49 pages.",
    file: "/resources/madio-opening-types-49-options.pdf",
  },
  {
    title: "Specification text",
    note: "Each system page has a clause to copy, a scale drawing and a glass weight check.",
    to: `${DW_BASE}/systems`,
  },
  {
    title: "Profiles, glass and hardware",
    note: "Frame sizes, glazing range, locking, mesh and partitions, side by side.",
    to: `${DW_BASE}/design-materials`,
  },
];

export const DWResources: React.FC = () => {
  usePageMeta(
    "Technical Resources | Catalogue, Drawings & Specifications | Madio Doors & Windows",
    "An expert guide to aluminium door and window specifications, wind load in Hyderabad and the standards to ask for, plus catalogue, drawings and data sheets for Madio systems.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Doors & Windows", path: DW_BASE },
          { name: "Technical Resources", path: `${DW_BASE}/resources` },
        ]),
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      <DWPageHero
        eyebrow="Technical Resources"
        breadcrumb="Technical Resources"
        title={
          <>
            The information behind <span className="italic text-[#C5A059]">the specification.</span>
          </>
        }
        intro="Data sheets, drawings and specification text for design and documentation, and a plain guide to reading a window specification."
      />

      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading title="Ready to use" />
          <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ready.map((r) => {
              const body = (
                <>
                  <span className="flex items-start justify-between gap-4">
                    <span className="font-serif font-light text-2xl leading-snug text-[#121212]">{r.title}</span>
                    {r.file ? <Download size={17} className="mt-1.5 shrink-0 text-[#C5A059]" /> : <ArrowRight size={17} className="mt-1.5 shrink-0 text-[#C5A059]" />}
                  </span>
                  <span className="mt-3 block text-sm text-[#6B6B6B] leading-relaxed">{r.note}</span>
                </>
              );
              const cls = "block h-full bg-white border border-black/10 p-7 hover:border-[#C5A059] transition-colors";
              return (
                <li key={r.title}>
                  {r.file ? (
                    <a href={r.file} download className={cls}>{body}</a>
                  ) : (
                    <Link to={r.to!} className={cls}>{body}</Link>
                  )}
                </li>
              );
            })}
          </ul>

          <h2 className="mt-16 text-2xl md:text-3xl font-serif font-light text-[#121212]">Sent for your project</h2>
          <p className="mt-3 text-[15px] text-[#6B6B6B] leading-relaxed max-w-2xl">
            Tell us the systems you are considering and we send the documents that match them.
          </p>
          <ul className="mt-6 border-t border-black/15 grid grid-cols-1 lg:grid-cols-2 lg:gap-x-12">
            {dwResources
              .filter((r) => !r.file)
              .map((r) => (
                <li key={r.id} id={r.id} className="scroll-mt-24 border-b border-black/10">
                  <Link
                    to={`${DW_BASE}/consultation?resource=${encodeURIComponent(r.title)}`}
                    className="group flex items-start justify-between gap-6 py-5"
                  >
                    <span>
                      <span className="block text-[17px] text-[#121212] group-hover:text-[#C5A059] transition-colors">{r.title}</span>
                      <span className="block mt-1 text-sm text-[#6B6B6B] leading-relaxed">{r.description}</span>
                    </span>
                    <span className="shrink-0 mt-1 text-sm text-[#C5A059]">Ask for it</span>
                  </Link>
                </li>
              ))}
          </ul>
        </div>
      </section>

      <DWTechnicalGuide />

      <ConsultBand
        title="Need something specific?"
        body="Tell us the system and the drawing or document you need, and we will send what is available for your project."
      />
    </div>
  );
};
