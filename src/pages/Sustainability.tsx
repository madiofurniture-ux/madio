import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { sustainabilityFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { GREEN_CHOICES, SUSTAINABILITY_PILLARS } from "../data/story";
import { whatsappLink } from "../data/business";
import heroImg from "../assets/core/sustainability-hallway.webp";
import limeImg from "../assets/core/sustainability-cimento.webp";
import { CONTAINER, PageHero, btn } from "../components/core/ui";

// Green building and sustainability. "Where we stand today" and "Green choices,
// space by space" repeat published product facts only (see
// SUSTAINABILITY_PILLARS and GREEN_CHOICES in src/data/story.ts).
//
// MADIO's own commitments (goals, dates, certifications) have not been
// supplied yet. Add them to COMMITMENTS below once the owner confirms them;
// the "Our plan" section only appears when the list has entries, so nothing
// is promised on the live site until then.
const COMMITMENTS: { goal: string; by?: string; detail?: string }[] = [];

export const Sustainability: React.FC = () => {
  usePageMeta(
    "Green Building & Sustainability | Eco-Friendly Finishes and Aluminium Windows | MADIO",
    "Green, environment-friendly choices from MADIO in Hyderabad: zero and low-VOC Madio Architectural Plasters finishes, breathable lime finishes, renovation over existing tiles, and recyclable, non-combustible aluminium windows and doors built to last.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "Sustainability", path: "/sustainability" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Green building and sustainability at MADIO",
          url: absoluteUrl("/sustainability"),
          about: { "@id": absoluteUrl("/#organization") },
          keywords: "green building, eco-friendly wall finishes, low-VOC plaster, zero-VOC, breathable lime finish, recyclable aluminium windows, Hyderabad",
          hasPart: GREEN_CHOICES.map((c) => ({
            "@type": "WebPageElement",
            name: `${c.space}: ${c.choice}`,
            description: c.why,
            url: absoluteUrl(c.link.to),
          })),
        },
        faqJsonLd(sustainabilityFaqs),
      ],
    },
  );

  return (
    <div className="bg-warm-white">
      <PageHero
        eyebrow="Green building · Sustainability"
        title={
          <>
            Greener spaces, <span className="italic text-brand-gold">built to last.</span>
          </>
        }
        intro={
          <p>
            The greenest material is the one you never have to replace. We start there: door and window systems built
            for decades of service, wall finishes with published VOC ratings, and finishes that renew a room without
            tearing it out. Below is what is already true of what we make, and how to specify it, space by space.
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

      {/* Green choices, space by space */}
      <section id="choices" className="bg-white border-t border-[#EBE8E2] py-20 lg:py-28">
        <div className={CONTAINER}>
          <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
            Specify greener
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] max-w-3xl">
            Green choices, <span className="italic text-[#C5A059]">space by space.</span>
          </h2>
          <p className="mt-6 max-w-2xl text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
            A quick guide for architects, interior designers and homeowners. Each choice links to the product page with
            its full specification.
          </p>
          <ul className="mt-12 divide-y divide-[#EBE8E2] border-y border-[#EBE8E2]">
            {GREEN_CHOICES.map((c) => (
              <li key={c.space} className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 md:items-baseline">
                <span className="md:col-span-3 text-[11px] tracking-[0.2em] uppercase font-sans font-medium text-[#6B6B6B]">
                  {c.space}
                </span>
                <span className="md:col-span-3 font-serif text-xl font-light text-[#121212]">{c.choice}</span>
                <p className="md:col-span-4 text-sm text-[#6B6B6B] font-light leading-relaxed">{c.why}</p>
                <Link
                  to={c.link.to}
                  className="md:col-span-2 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] hover:text-[#121212] md:justify-end"
                >
                  {c.link.label} <ArrowUpRight size={12} />
                </Link>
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
            <p className="mt-8 text-sm text-[#6B6B6B] font-light leading-relaxed">
              We work with architects and interior designers on a simple idea: grow and let grow.{" "}
              <Link to="/architects#grow" className="text-[#121212] underline underline-offset-4 decoration-[#C5A059]/60 hover:text-[#C5A059]">
                See what that means for your studio
              </Link>
              .
            </p>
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
            Green building, <span className="italic text-[#C5A059]">answered plainly.</span>
          </>
        }
      />
    </div>
  );
};
