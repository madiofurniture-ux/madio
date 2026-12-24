// Shared building blocks for the Madio Doors & Windows pages, so every page
// in the division reads as one system: same hero, section heading, table
// and closing consultation band.
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { DW_BASE, dwWhatsAppLink } from "../../data/dwArchitect";
import { windowDoorTypologies, type DWSystem } from "../../data/doorsWindows";
import { responsiveImg } from "../../lib/image";
import { Elevation, elevationFor, typologyElevation } from "./Elevation";

export const DW_ACCENT = "#C5A059";

export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span
    className={`text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 ${className}`}
    style={{ color: DW_ACCENT }}
  >
    {children}
  </span>
);

export const Hatch: React.FC<{ opacity?: number }> = ({ opacity = 0.12 }) => (
  <div
    className="absolute inset-0"
    style={{
      backgroundImage:
        "repeating-linear-gradient(45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 50%)",
      backgroundSize: "24px 24px",
      opacity,
    }}
  />
);

/** Dark page hero used by every D&W sub-page. */
export const DWPageHero: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro: string;
  breadcrumb?: string;
  children?: React.ReactNode;
}> = ({ eyebrow, title, intro, breadcrumb, children }) => (
  <section className="relative bg-[#121212] pt-36 pb-20 px-6 md:px-12 overflow-hidden">
    <Hatch opacity={0.08} />
    <div className="relative z-10 max-w-7xl mx-auto">
      <nav aria-label="Breadcrumb" className="mb-8 text-[10px] uppercase tracking-[0.2em] font-sans text-white/50">
        <Link to={DW_BASE} className="hover:text-[#C5A059] transition-colors">Doors &amp; Windows</Link>
        {breadcrumb && (
          <>
            <span className="mx-2">/</span>
            <span className="text-white/80">{breadcrumb}</span>
          </>
        )}
      </nav>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="text-4xl md:text-6xl font-serif font-light text-white leading-[1.1] mb-6 max-w-4xl">{title}</h1>
      <p className="text-base md:text-lg text-[#D8CFC0] font-light leading-relaxed max-w-2xl">{intro}</p>
      {children}
    </div>
  </section>
);

export const SectionHeading: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  dark?: boolean;
}> = ({ eyebrow, title, intro, dark }) => (
  <div className="mb-10 md:mb-12">
    <Eyebrow>{eyebrow}</Eyebrow>
    <h2 className={`text-2xl md:text-4xl font-serif font-light leading-tight ${dark ? "text-white" : "text-[#121212]"}`}>
      {title}
    </h2>
    {intro && (
      <p className={`text-sm font-light leading-relaxed max-w-2xl mt-4 ${dark ? "text-[#C4B9A8]" : "text-[#6B6B6B]"}`}>
        {intro}
      </p>
    )}
  </div>
);

export const DataTable: React.FC<{ headers: string[]; rows: string[][]; caption?: string }> = ({ headers, rows, caption }) => (
  <div className="overflow-x-auto border border-[#EBE8E2]">
    <table className="w-full text-xs">
      {caption && <caption className="sr-only">{caption}</caption>}
      <thead>
        <tr className="bg-[#121212]">
          {headers.map((h) => (
            <th
              key={h}
              scope="col"
              className="text-left font-sans font-medium uppercase tracking-[0.1em] text-[10px] text-white px-4 py-3 whitespace-nowrap"
            >
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, i) => (
          <tr key={i} className={i % 2 === 1 ? "bg-[#F4F1EA]/60" : "bg-white"}>
            {row.map((cell, j) => (
              <td
                key={j}
                className={`px-4 py-3 align-top ${
                  j === 0 ? "font-medium text-[#121212] whitespace-nowrap" : "text-[#6B6B6B] font-light"
                }`}
              >
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export const PrimaryButton: React.FC<{ to: string; children: React.ReactNode; className?: string }> = ({
  to,
  children,
  className = "",
}) => (
  <Link
    to={to}
    className={`inline-flex items-center justify-center gap-2 px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-all duration-300 text-center ${className}`}
  >
    {children}
  </Link>
);

/** Closing band on every D&W page: consultation first, WhatsApp as a quiet second option. */
export const ConsultBand: React.FC<{ title?: React.ReactNode; body?: string; system?: string }> = ({
  title = (
    <>
      Discuss your project with <span className="italic text-[#C5A059]">Madio</span>.
    </>
  ),
  body = "Share the drawings, the openings and the stage you are at. We will come back with system recommendations and the next steps.",
  system,
}) => (
  <section className="bg-[#121212] py-20 px-6 md:px-12 text-center">
    <div className="max-w-3xl mx-auto">
      <h2 className="text-3xl md:text-4xl font-serif font-light text-white leading-snug mb-6">{title}</h2>
      <p className="text-sm text-[#C4B9A8] font-light leading-relaxed mb-10">{body}</p>
      <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
        <PrimaryButton to={`${DW_BASE}/consultation${system ? `?system=${system}` : ""}`} className="w-full sm:w-auto">
          Discuss Your Project <ArrowRight size={12} />
        </PrimaryButton>
        <a
          href={dwWhatsAppLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-sans text-white/60 hover:text-white transition-colors"
        >
          <MessageCircle size={14} /> or message us on WhatsApp
        </a>
      </div>
    </div>
  </section>
);

/** The opening types, drawn as elevations (not photographs, not to scale). */
export const OpeningTypes: React.FC<{ dark?: boolean }> = ({ dark }) => {
  const types = [
    ...windowDoorTypologies.slice(0, 2),
    { configuration: "Slide & Fold", application: "Openings that need to clear completely; living rooms onto terraces" },
    ...windowDoorTypologies.slice(2),
  ];
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
      {types.map((t) => (
        <li
          key={t.configuration}
          className={`p-5 border ${dark ? "border-[#2A2A2A] text-[#EBE8E2]" : "border-[#EBE8E2] bg-white text-[#121212]"}`}
        >
          <Elevation
            type={t.configuration === "Slide & Fold" ? "slidefold" : typologyElevation[t.configuration] ?? "fixed"}
            title={`${t.configuration} elevation`}
            className={`w-full h-auto mb-4 ${dark ? "text-[#C5A059]" : "text-[#121212]"}`}
          />
          <h3 className={`text-base font-serif font-light mb-1 ${dark ? "text-white" : "text-[#121212]"}`}>{t.configuration}</h3>
          <p className={`text-[11px] font-light leading-snug ${dark ? "text-[#C4B9A8]" : "text-[#6B6B6B]"}`}>{t.application}</p>
        </li>
      ))}
    </ul>
  );
};

/** Small picture of a system: its photo or catalogue image, else its elevation. */
export const SystemThumb: React.FC<{ system: DWSystem }> = ({ system }) => {
  const src = system.images[0] ?? system.visual?.src;
  return src ? (
    <img
      {...responsiveImg(src, "(min-width: 768px) 16vw, 100vw", 600)}
      alt={system.images[0] ? system.name : system.visual?.alt ?? system.name}
      loading="lazy"
      className="w-full h-full object-cover"
    />
  ) : (
    <Elevation type={elevationFor(system.id, system.family)} title={`${system.name} elevation`} className="w-full h-full p-3 text-[#121212]/70" />
  );
};
