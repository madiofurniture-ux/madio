import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { whatsappLink } from "../data/business";

// Shown for any address the site doesn't have (an old link, a typo). Before
// this, such addresses rendered an empty page. noindex keeps it out of search.
export const NotFound: React.FC = () => {
  usePageMeta(
    "Page not found | MADIO Hyderabad",
    "This page isn't on the MADIO site. Explore Madio Furniture, Madio Architectural Plasters and Madio Doors and Windows, or contact the Experience Center in Kondapur, Hyderabad.",
    { noindex: true },
  );

  const links = [
    { to: "/", label: "MADIO home" },
    { to: "/furniture", label: "Madio Furniture" },
    { to: "/map", label: "Madio Architectural Plasters (MAP)" },
    { to: "/doors-windows", label: "Madio Doors and Windows" },
    { to: "/visit", label: "Book a visit" },
    { to: "/contact", label: "Contact us" },
  ];

  return (
    <section className="bg-charcoal text-white min-h-[80vh] flex items-center pt-24">
      <div className="max-w-3xl mx-auto px-6 py-24 md:py-32 text-center">
        <p aria-hidden="true" className="font-serif font-light text-[120px] md:text-[180px] leading-none text-white/[0.06] select-none">404</p>
        <p className="text-[11px] uppercase tracking-[0.3em] text-[#C5A059] font-sans font-medium -mt-10 md:-mt-14">Page not found</p>
        <h1 className="mt-6 font-serif font-light text-5xl md:text-6xl leading-[1.05] text-white">
          We couldn't find <span className="italic text-[#C5A059]">that page.</span>
        </h1>
        <p className="mt-6 text-base md:text-lg text-white/70 font-light leading-relaxed">
          The link may be old or mistyped. Here are the places most visitors are looking for.
        </p>
        <ul className="mt-10 flex flex-wrap justify-center gap-3">
          {links.map((l) => (
            <li key={l.to}>
              <Link
                to={l.to}
                className="inline-flex items-center gap-2 border border-white/30 px-5 py-3 text-[11px] uppercase tracking-[0.2em] font-sans text-white hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                {l.label} <ArrowRight size={13} />
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={whatsappLink("Hello MADIO, I was looking for a page on your website and couldn't find it.")}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-sans text-white/60 hover:text-brand-gold"
        >
          <MessageCircle size={14} /> Or ask us on WhatsApp
        </a>
      </div>
    </section>
  );
};
