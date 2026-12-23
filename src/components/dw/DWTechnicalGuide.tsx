import React from "react";
import { SectionHeading } from "./DWUI";
import {
  expertFaqs,
  modernIdeas,
  readingSpecs,
  standards,
  standardsNote,
  strengths,
  windNotes,
  type GuideItem,
} from "../../data/dwTechnicalGuide";

const TermList: React.FC<{ items: GuideItem[]; cols?: string }> = ({ items, cols = "md:grid-cols-2" }) => (
  <dl className={`grid grid-cols-1 ${cols} gap-x-10 gap-y-6`}>
    {items.map((i) => (
      <div key={i.term} className="border-t border-[#EBE8E2] pt-4">
        <dt className="text-sm font-serif text-[#121212] mb-1">{i.term}</dt>
        <dd className="text-xs text-[#6B6B6B] font-light leading-relaxed">{i.text}</dd>
      </div>
    ))}
  </dl>
);

/** Expert guide: reading a specification, wind load, standards, modern ideas, strengths and FAQs. */
export const DWTechnicalGuide: React.FC = () => (
  <>
    <section id="guide" className="scroll-mt-24 border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="Expert guide"
          title={
            <>
              How to read a <span className="italic text-[#C5A059]">window specification.</span>
            </>
          }
          intro="The numbers that decide how a door or window looks, holds up and lasts, and what to look for in each."
        />
        <TermList items={readingSpecs} cols="md:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>

    <section className="bg-[#121212] text-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <SectionHeading dark eyebrow="Engineering" title={windNotes.title} />
        </div>
        <div className="lg:col-span-7 space-y-5">
          {windNotes.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-sm text-white/75 font-light leading-relaxed">
              {p}
            </p>
          ))}
        </div>
      </div>
    </section>

    <section className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="Standards" title="The standards worth asking about." intro={standardsNote} />
        <TermList items={standards} cols="md:grid-cols-2 lg:grid-cols-3" />
      </div>
    </section>

    <section className="border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading
          eyebrow="What's new"
          title="Modern ideas in aluminium doors and windows."
          intro="Where the industry is heading, and where the Madio range already is."
        />
        <TermList items={modernIdeas} />
      </div>
    </section>

    <section className="py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <SectionHeading eyebrow="In numbers" title="Where the Madio range is strong." />
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
          {strengths.map((s) => (
            <div key={s.term} className="bg-[#F4F1EA] p-6">
              <p className="text-2xl md:text-3xl font-serif font-light text-[#C5A059] mb-2">{s.term}</p>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">{s.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    <section className="border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
      <div className="max-w-4xl mx-auto">
        <SectionHeading eyebrow="Ask an expert" title="Questions we are often asked." />
        <div className="divide-y divide-[#EBE8E2] border-y border-[#EBE8E2]">
          {expertFaqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="cursor-pointer list-none flex justify-between items-start gap-6 text-base font-serif font-light text-[#121212]">
                {f.q}
                <span className="text-[#C5A059] text-xl leading-none transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-[#6B6B6B] font-light leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  </>
);
