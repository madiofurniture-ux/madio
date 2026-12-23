import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { sustainabilityFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { SUSTAINABILITY_PILLARS } from "../data/story";
import { whatsappLink } from "../data/business";
import heroImg from "../assets/core/sustainability-hallway.webp";
import limeImg from "../assets/core/sustainability-cimento.webp";
import { CONTAINER, PageHero, btn } from "../components/core/ui";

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
    <div className="bg-warm-white">
      <PageHero
        eyebrow="Our sustainability vision"
        title={
          <>
            Made to last, <span className="italic text-brand-gold">chosen with care.</span>
          </>
        }
        intro={
          <p>
            Longevity comes first: door and window systems built for decades of service, wall finishes with published VOC
            ratings, and furniture worth keeping. Below is what is already true of what we make, product by product.
          </p>
        }
        image={heroImg}
        imageAlt="A bright hallway with smooth, light-coloured plaster walls and timber trim"
        actions={
          <a href="#today" className={btn.primaryOnDark}>
            Where we stand today <ArrowRight size={13} aria-hidden="true" />
          </a>
        }
      />

      {/* Where we stand today */}
      <section id="today" className="py-20 lg:py-28">
        <div className={CONTAINER}>
          <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
            Where we stand today
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] max-w-2xl">
            What is already true of <span className="italic text-[#C5A059]">what we make.</span>
          </h2>
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-black/10 border border-black/10">
            {SUSTAINABILITY_PILLARS.map((p, i) => (
              <li key={p.title} className="bg-white p-8 lg:p-10 flex flex-col reveal-on-scroll">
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
      <section className="bg-white border-y border-[#EBE8E2] py-20 lg:py-28">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center`}>
          <div className="relative aspect-[4/3] bg-[#EBE8E2] overflow-hidden">
            <img
              src={limeImg}
              alt="A Cimento microcement wall by Madio Architectural Plasters, with a framed mirror"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
              For architects and consultants
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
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
                className={btn.primary}
              >
                Ask the trade desk <ArrowRight size={12} />
              </Link>
              <a
                href={whatsappLink("Hello MADIO, I'm specifying a project with sustainability goals and would like product data.")}
                target="_blank"
                rel="noopener noreferrer"
                className={btn.secondary}
              >
                <MessageCircle size={13} /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Our plan: shown only once commitments are confirmed */}
      {COMMITMENTS.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className={CONTAINER}>
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
              Our plan
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
              What we are <span className="italic text-[#C5A059]">working towards.</span>
            </h2>
            <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-px bg-black/10 border border-black/10">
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
