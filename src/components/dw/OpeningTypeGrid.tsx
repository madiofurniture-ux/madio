import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Elevation } from "./Elevation";
import type { OpeningType } from "../../data/dwOpenings";
import { dwSystems, getCategoryMeta } from "../../data/doorsWindows";
import { DW_BASE, hasPublicPage } from "../../data/dwArchitect";

/** Opening types as schedule-style cards: elevation, how it opens, where it goes, glass. */
export const OpeningTypeGrid: React.FC<{ items: OpeningType[] }> = ({ items }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {items.map((t) => (
      <li key={t.id} id={t.id} className="scroll-mt-24 flex flex-col bg-white border border-[#EBE8E2] p-6">
        <Elevation type={t.elevation} title={`${t.name}, elevation`} className="w-full h-auto mb-5 text-[#121212]" />
        <h3 className="text-lg font-serif font-light text-[#121212] leading-snug mb-2">{t.name}</h3>
        <p className="text-sm text-[#6B6B6B] font-light leading-relaxed mb-4">{t.how}</p>
        <dl className="mt-auto grid grid-cols-[auto,1fr] gap-x-4 gap-y-1.5 text-xs">
          <dt className="uppercase tracking-[0.12em] text-[10px] text-[#121212]/60 pt-0.5">Best for</dt>
          <dd className="text-[#121212] font-light">{t.use}</dd>
          <dt className="uppercase tracking-[0.12em] text-[10px] text-[#121212]/60 pt-0.5">Glass</dt>
          <dd className="text-[#121212] font-light">{t.glass}</dd>
          <dt className="uppercase tracking-[0.12em] text-[10px] text-[#121212]/60 pt-0.5">Example</dt>
          <dd className="text-[#121212] font-light">{t.example} mm</dd>
        </dl>
      </li>
    ))}
  </ul>
);

/** Cards for named systems, linking to their pages where one exists. */
export const SystemPicks: React.FC<{ ids: string[]; note?: (id: string) => string | undefined }> = ({ ids, note }) => (
  <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
    {ids.map((id) => {
      const s = dwSystems.find((x) => x.id === id);
      const meta = getCategoryMeta(id);
      if (!s || !meta) return null;
      const facts = [
        s.specs.interlock && `${s.specs.interlock} interlock`,
        s.specs.maxHeight && `up to ${s.specs.maxHeight} high`,
        s.specs.glassThickness && `${s.specs.glassThickness} glass`,
      ].filter(Boolean);
      const body = (
        <>
          <h3 className="text-lg font-serif font-light text-[#121212] mb-1">{s.name}</h3>
          <p className="text-xs text-[#6B6B6B] font-light mb-3">{s.tagline}</p>
          {facts.length > 0 && (
            <p className="text-[10px] uppercase tracking-[0.12em] font-sans text-[#121212]/70 leading-relaxed">{facts.join(" · ")}</p>
          )}
          {note?.(id) && <p className="mt-3 text-xs text-[#121212] font-light">{note(id)}</p>}
          <span className="mt-4 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] inline-flex items-center gap-1.5">
            {hasPublicPage(id) ? "View system" : "Ask about this system"} <ArrowRight size={11} />
          </span>
        </>
      );
      const cls = "group flex flex-col bg-white border border-[#EBE8E2] hover:border-[#C5A059]/40 transition-colors p-6 h-full";
      return (
        <li key={id}>
          <Link
            to={hasPublicPage(id) ? `${DW_BASE}/${id}` : `${DW_BASE}/consultation?interest=${encodeURIComponent(s.name)}`}
            className={cls}
          >
            {body}
          </Link>
        </li>
      );
    })}
  </ul>
);
