import React from "react";
import { Star, ArrowUpRight } from "lucide-react";
import { GOOGLE_RATING, GOOGLE_REVIEWS, GOOGLE_REVIEWS_URL } from "../data/reviews";

// "What clients say": a strip of selected Google reviews, quoted word for word
// from MADIO's own listing (see src/data/reviews.ts), with a link to read all
// of them on Google Maps.
export const GoogleReviews: React.FC = () => (
  <section className="bg-[#F4F1EA] border-t border-black/10 py-20 lg:py-28 px-6 lg:px-10">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
        <div>
          <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">
            What clients say
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] reveal-on-scroll">
            Rated {GOOGLE_RATING} on <span className="italic text-[#C5A059]">Google.</span>
          </h2>
          <div className="mt-3 flex items-center gap-1" aria-label={`${GOOGLE_RATING} out of 5 stars`}>
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} className="text-[#C5A059]" fill="#C5A059" aria-hidden="true" />
            ))}
          </div>
        </div>
        <a
          href={GOOGLE_REVIEWS_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 self-start md:self-auto text-[11px] uppercase tracking-[0.22em] font-sans font-medium text-[#121212] hover:text-[#C5A059] transition-colors"
        >
          Read all reviews on Google <ArrowUpRight size={12} />
        </a>
      </div>

      <ul className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6 md:mx-0 md:px-0 md:grid md:grid-cols-3 md:overflow-visible">
        {GOOGLE_REVIEWS.map((r, i) => (
          <li
            key={r.author + i}
            className={`snap-start shrink-0 w-[85%] sm:w-[60%] md:w-auto bg-white border border-black/10 p-8 lg:p-10 flex flex-col reveal-on-scroll ${
              i >= 3 ? "md:hidden" : ""
            }`}
            style={{ animationDelay: `${i * 60}ms` }}
          >
            <div className="flex gap-0.5 mb-4" aria-hidden="true">
              {Array.from({ length: 5 }).map((_, s) => (
                <Star key={s} size={12} className="text-[#C5A059]" fill="#C5A059" />
              ))}
            </div>
            <blockquote className="text-sm text-[#3A3A3A] font-light leading-relaxed flex-grow">
              “{r.text}”
            </blockquote>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] font-sans font-medium text-[#121212]">{r.author}</p>
            <p className="mt-1 text-[11px] text-[#6B6B6B] font-light">
              {r.role ? `${r.role} · ` : ""}Google review
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
