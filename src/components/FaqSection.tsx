import React from "react";
import { Plus } from "lucide-react";
import type { Faq } from "../data/faqs";

// Native <details> accordion: readable with JavaScript off, fully present in
// the prerendered HTML (so search and AI answer engines see every answer),
// and keyboard accessible without extra code. Pair it with faqJsonLd() in
// the page's usePageMeta call so the structured data matches what's shown.
export const FaqSection: React.FC<{
  items: Faq[];
  eyebrow?: string;
  title: React.ReactNode;
  className?: string;
  /** Anchor for links such as /#faq. */
  id?: string;
}> = ({ items, eyebrow = "Questions", title, className = "", id = "faq" }) => (
  <section id={id} className={`bg-white border-t border-black/10 py-20 lg:py-28 px-6 lg:px-10 ${className}`}>
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-4">
        <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium text-[#C5A059] block mb-4">
          {eyebrow}
        </span>
        <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] text-balance">
          {title}
        </h2>
        <div className="mt-6 w-12 h-px bg-[#C5A059]" />
      </div>
      <div className="lg:col-span-8 border-t border-black/10">
        {items.map((it) => (
          <details key={it.q} className="faq-item group border-b border-black/10">
            <summary className="flex items-start justify-between gap-6 py-6 cursor-pointer list-none">
              <h3 className="text-lg md:text-xl font-serif font-light text-[#121212] leading-snug group-open:text-[#C5A059] transition-colors duration-300">
                {it.q}
              </h3>
              <Plus
                size={18}
                strokeWidth={1.25}
                aria-hidden="true"
                className="shrink-0 mt-1 text-[#C5A059] transition-transform duration-300 group-open:rotate-45"
              />
            </summary>
            <p className="pb-7 pr-10 text-sm md:text-[15px] text-[#6B6B6B] font-light leading-relaxed max-w-2xl">
              {it.a}
            </p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
