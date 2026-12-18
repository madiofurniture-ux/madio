// Two small building blocks for the brand pages: who a brand works with, and
// how a project runs from the first visit to handover. The words are passed
// in by each page so every brand speaks about its own work.
import React from "react";

export type Audience = { who: string; title: string; body: string };
export type Step = { title: string; body: string };

export const WhoWeWorkWith: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  items: Audience[];
  dark?: boolean;
}> = ({ eyebrow = "Who we work with", title, intro, items, dark }) => (
  <section className={`border-t py-20 px-6 md:px-12 ${dark ? "bg-[#121212] border-[#2A2A2A]" : "bg-white border-[#EBE8E2]"}`}>
    <div className="max-w-7xl mx-auto">
      <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">{eyebrow}</span>
      <h2 className={`text-3xl md:text-5xl font-serif font-light leading-tight mb-4 ${dark ? "text-white" : "text-[#121212]"}`}>{title}</h2>
      {intro && <p className={`text-sm font-light leading-relaxed max-w-2xl mb-12 ${dark ? "text-[#C4B9A8]" : "text-[#6B6B6B]"}`}>{intro}</p>}
      <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px ${intro ? "" : "mt-12"} ${dark ? "bg-[#2A2A2A]" : "bg-[#EBE8E2] border border-[#EBE8E2]"}`}>
        {items.map((a) => (
          <article key={a.who} className={`p-7 flex flex-col ${dark ? "bg-[#121212]" : "bg-white"}`}>
            <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C5A059] mb-3">{a.who}</span>
            <h3 className={`text-lg font-serif font-light mb-3 ${dark ? "text-white" : "text-[#121212]"}`}>{a.title}</h3>
            <p className={`text-xs font-light leading-relaxed ${dark ? "text-[#C4B9A8]" : "text-[#6B6B6B]"}`}>{a.body}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

export const ProjectSteps: React.FC<{
  eyebrow?: string;
  title: React.ReactNode;
  intro?: string;
  steps: Step[];
}> = ({ eyebrow = "Working with us", title, intro, steps }) => (
  <section className="border-t border-[#EBE8E2] bg-[#F4F1EA] py-20 px-6 md:px-12">
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-4">
        <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">{eyebrow}</span>
        <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-tight mb-5">{title}</h2>
        {intro && <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">{intro}</p>}
      </div>
      <ol className="lg:col-span-8 space-y-px bg-[#EBE8E2] border border-[#EBE8E2]">
        {steps.map((s, i) => (
          <li key={s.title} className="bg-white p-6 md:p-7 grid grid-cols-[2.5rem_1fr] gap-4">
            <span className="text-2xl font-serif font-light text-[#C5A059] leading-none">{i + 1}</span>
            <div>
              <h3 className="text-base font-serif font-light text-[#121212] mb-1">{s.title}</h3>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">{s.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
