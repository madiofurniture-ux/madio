import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { groupFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { BRANDS, EMAIL, EXPERIENCE_CENTER, PHONES } from "../data/business";
import heroImg from "../assets/products/marbre/3.jpg";

// Group "About" page: who MADIO is, the three brands, where to see them and
// who it works with. Every statement repeats a fact already published on the
// site. Founding year, team, project references and certifications are not
// shown because they haven't been supplied yet; add them here when they are.
export const AboutMadio: React.FC = () => {
  usePageMeta(
    "About MADIO | Furniture, Architectural Plasters, Doors & Windows, Hyderabad",
    "MADIO (Madio Gruppo) is a Hyderabad house of three brands: Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows, all on display at the Madio Experience Center in Kondapur.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "About", path: "/about" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          name: "About MADIO",
          url: absoluteUrl("/about"),
          about: { "@id": absoluteUrl("/#organization") },
          mainEntity: { "@id": absoluteUrl("/#organization") },
        },
        faqJsonLd(groupFaqs),
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      <section className="relative bg-[#121212] text-white pt-40 pb-24 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden">
        <img src={heroImg} alt="" aria-hidden="true" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-[#121212]/40" />
        <div className="relative max-w-5xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans text-[#C5A059] block mb-6">About MADIO</span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.08]">
            A Hyderabad house of <span className="italic text-[#C5A059]">three design brands.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-sm md:text-lg font-light text-[#F4F1EA]/90 leading-relaxed">
            MADIO, also known as Madio Gruppo, brings together furniture, architectural plaster finishes and aluminium
            door and window systems for homes, villas, hospitality and commercial interiors, with all three on show at
            one Experience Center in Kondapur.
          </p>
        </div>
      </section>

      {/* Brands */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
            The <span className="italic text-[#C5A059]">brands.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
            {BRANDS.map((b) => (
              <Link key={b.key} to={b.href} className="group bg-white p-8 md:p-10 flex flex-col hover:bg-[#F4F1EA] transition-colors">
                <h3 className="font-serif text-2xl font-light text-[#121212] group-hover:text-[#C5A059] transition-colors">{b.name}</h3>
                <p className="mt-4 text-sm text-[#6B6B6B] font-light leading-relaxed flex-grow">{b.summary}</p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059]">
                  Explore <ArrowUpRight size={12} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Who we work with + where */}
      <section className="bg-white border-y border-[#EBE8E2] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          <div>
            <h2 className="text-3xl font-serif font-light text-[#121212] leading-snug">
              Who we <span className="italic text-[#C5A059]">work with.</span>
            </h2>
            <ul className="mt-8 space-y-5 text-sm text-[#6B6B6B] font-light leading-relaxed">
              <li>
                <strong className="font-medium text-[#121212]">Homeowners</strong> furnishing and finishing apartments,
                villas and independent houses.
              </li>
              <li>
                <strong className="font-medium text-[#121212]">Architects and interior designers</strong> specifying
                furniture, finishes and openings for their clients.{" "}
                <Link to="/architects" className="text-[#121212] underline hover:text-[#C5A059]">
                  For architects & designers
                </Link>
              </li>
              <li>
                <strong className="font-medium text-[#121212]">Builders and developers</strong> furnishing, finishing and
                glazing residential projects.
              </li>
              <li>
                <strong className="font-medium text-[#121212]">Hospitality and commercial projects</strong>, from hotel
                rooms and lobbies to offices.
              </li>
            </ul>
            <p className="mt-8 text-sm text-[#6B6B6B] font-light leading-relaxed">
              Madio Architectural Plasters supplies its systems across India, and couriers sample boards to
              architecture offices nationwide.
            </p>
          </div>
          <div>
            <h2 className="text-3xl font-serif font-light text-[#121212] leading-snug">
              Where to <span className="italic text-[#C5A059]">find us.</span>
            </h2>
            <div className="mt-8 text-sm text-[#121212] font-light leading-relaxed space-y-2">
              <p className="font-medium">{EXPERIENCE_CENTER.name}</p>
              <p>{EXPERIENCE_CENTER.fullAddress}</p>
              <p className="text-[#6B6B6B]">{EXPERIENCE_CENTER.hours}</p>
              <p className="text-[#6B6B6B] pt-2">
                {PHONES.map((p) => p.label).join(" · ")}
                <br />
                {EMAIL}
              </p>
            </div>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/visit"
                className="inline-flex items-center justify-center gap-2 bg-[#C5A059] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#121212] transition-colors"
              >
                Book a visit <ArrowRight size={12} />
              </Link>
              <Link
                to="/contact?source=general"
                className="inline-flex items-center justify-center border border-[#121212] text-[#121212] px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={groupFaqs}
        eyebrow="Good to know"
        title={
          <>
            Questions about <span className="italic text-[#C5A059]">MADIO.</span>
          </>
        }
      />
    </div>
  );
};
