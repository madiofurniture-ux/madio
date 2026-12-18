import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { sustainabilityFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { SUSTAINABILITY_PILLARS } from "../data/story";
import { whatsappLink } from "../data/business";
import heroImg from "../assets/dw2026/project-luxury-residence-sliding.webp";
import limeImg from "../assets/products/marbre/3.jpg";

// Our sustainability vision. "Where we stand today" repeats published product
// facts only (see SUSTAINABILITY_PILLARS in src/data/story.ts).
//
// MADIO's own commitments (goals, dates, certifications) have not been
// supplied yet. Add them to COMMITMENTS below once the owner confirms them;
// the "Our plan" section only appears when the list has entries, so nothing
// is promised on the live site until then.
const COMMITMENTS: { goal: string; by?: string; detail?: string }[] = [];

export const Sustainability: React.FC = () => {
  usePageMeta(
    "Sustainability at MADIO | Durable Aluminium Systems and Low-VOC Finishes",
    "MADIO's sustainability vision: aluminium door and window systems that are 100% recyclable with thermal-break frames and DGU glazing, low and zero-VOC Madio Architectural Plasters finishes, and furniture, finishes and openings chosen to last.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "Sustainability", path: "/sustainability" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Sustainability at MADIO",
          url: absoluteUrl("/sustainability"),
          about: { "@id": absoluteUrl("/#organization") },
        },
        faqJsonLd(sustainabilityFaqs),
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      {/* Hero */}
      <section className="relative bg-[#1E2420] text-white pt-40 pb-24 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden">
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1E2420] via-[#1E2420]/60 to-[#1E2420]/30" />
        <div className="relative max-w-5xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans text-[#C5A059] block mb-6">
            Our sustainability vision
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.08]">
            Built to last is where <span className="italic text-[#C5A059]">responsible building begins.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-sm md:text-lg font-light text-[#F4F1EA]/90 leading-relaxed">
            The most sustainable product is the one nobody has to replace. So our first commitment is longevity:
            systems, finishes and furniture chosen to stay in service for decades, and a team that keeps them working.
            Here is where we stand today.
          </p>
        </div>
      </section>

      {/* Where we stand today */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">
            Where we stand today
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug max-w-2xl">
            What is already true of <span className="italic text-[#C5A059]">what we make.</span>
          </h2>
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
            {SUSTAINABILITY_PILLARS.map((p, i) => (
              <li key={p.title} className="bg-white p-8 flex flex-col">
                <span className="text-[10px] font-mono text-[#C5A059] block mb-3">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="font-serif text-2xl font-light text-[#121212]">{p.title}</h3>
                <p className="mt-3 text-sm text-[#6B6B6B] font-light leading-relaxed flex-grow">{p.text}</p>
                {p.link && (
                  <Link
                    to={p.link.to}
                    className="mt-6 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] hover:text-[#121212]"
                  >
                    {p.link.label} <ArrowUpRight size={12} />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Specifying with intent: for architects and consultants */}
      <section className="bg-white border-y border-[#EBE8E2] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="relative aspect-[4/3] bg-[#EBE8E2] overflow-hidden">
            <img
              src={limeImg}
              alt="Marbre Venetian plaster finish by Madio Architectural Plasters"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">
              For architects and consultants
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
              Specifying for a project <span className="italic text-[#C5A059]">with sustainability goals?</span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
              Tell us what your consultant needs. Each MAP finish page lists its VOC rating, substrates and coverage
              where published, and Madio Doors and Windows shares glazing, profile and hardware details opening by
              opening. Anything not online, we share on request.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/architects#register"
                className="inline-flex items-center justify-center gap-2 bg-[#C5A059] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#121212] transition-colors"
              >
                Ask the trade desk <ArrowRight size={12} />
              </Link>
              <a
                href={whatsappLink("Hello MADIO, I'm specifying a project with sustainability goals and would like product data.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-[#121212] text-[#121212] px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:border-[#C5A059] hover:text-[#C5A059] transition-colors"
              >
                <MessageCircle size={13} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our plan: shown only once commitments are confirmed */}
      {COMMITMENTS.length > 0 && (
        <section className="py-20 md:py-28 px-6 md:px-12">
          <div className="max-w-7xl mx-auto">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4 text-[#C5A059]">
              Our plan
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
              What we are <span className="italic text-[#C5A059]">working towards.</span>
            </h2>
            <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
              {COMMITMENTS.map((c) => (
                <li key={c.goal} className="bg-white p-8">
                  {c.by && <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#6B6B6B]">By {c.by}</span>}
                  <h3 className="mt-2 font-serif text-xl font-light text-[#121212]">{c.goal}</h3>
                  {c.detail && <p className="mt-3 text-sm text-[#6B6B6B] font-light leading-relaxed">{c.detail}</p>}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FaqSection
        items={sustainabilityFaqs}
        eyebrow="Good questions"
        title={
          <>
            Sustainability, <span className="italic text-[#C5A059]">answered plainly.</span>
          </>
        }
      />
    </div>
  );
};
