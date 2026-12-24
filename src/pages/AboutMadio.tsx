import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { groupFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { BRANDS, EMAIL, EXPERIENCE_CENTER, PHONES } from "../data/business";
import { ProjectJourney, SustainabilityTeaser, WelcomeSection, WhoWeWorkWith } from "../components/StorySections";
import portalImg from "../assets/map-sites/showroom-portal.webp";
import rakingImg from "../assets/map-sites/showroom-raking-light.webp";
import terraceImg from "../assets/map-sites/site-terrace.webp";
import { BODY, CONTAINER, Eyebrow, H2, PageHero, SECTION, btn } from "../components/core/ui";
import heroImg from "../assets/map-sites/showroom-tree.webp";
import furnitureLogo from "../assets/brand/madio-furniture-logo-cream.webp";
import mapLogo from "../assets/brand/map-logo-white.webp";
import dwLogo from "../assets/brand/madio-doors-windows-logo-gold.webp";

// Group "About" page: who MADIO is, the three brands, who it works with, how
// a project runs and where to see it all. Every statement repeats a fact
// already published on the site. Still to come from the owner (see the gap
// list in src/data/story.ts): the founding story in his own words, a team
// photo with names, project references and any certifications — shown as
// clean placeholders below, never invented.

const LOGOS: Record<string, { src: string; h: string }> = {
  furniture: { src: furnitureLogo, h: "h-7" },
  map: { src: mapLogo, h: "h-9" },
  "doors-windows": { src: dwLogo, h: "h-9" },
};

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
    <div className="bg-warm-white">
      <PageHero
        eyebrow="About MADIO"
        title={
          <>
            A Hyderabad house of <span className="italic text-brand-gold">three brands.</span>
          </>
        }
        intro={
          <p>
            MADIO, also known as Madio Gruppo, brings together furniture, architectural plaster finishes, and aluminium
            door and window systems. Architects, builders, homeowners and hospitality teams come to one Experience Center
            in Kondapur to see them side by side, and work with one team from the first conversation to handover.
          </p>
        }
        image={heroImg}
        imageAlt="A daybed under the skylight tree at the Madio Experience Center in Kondapur"
        actions={
          <>
            <Link to="/visit" className={btn.primaryOnDark}>
              Visit the Experience Center <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <a href="#brands" className={btn.secondaryOnDark}>
              Meet the brands
            </a>
          </>
        }
      />

      <WelcomeSection aboutLink={false} />

      {/* Brands, with their official logos */}
      <section id="brands" className={`${SECTION} bg-warm-white`}>
        <div className={CONTAINER}>
          <div className="max-w-3xl">
            <Eyebrow>The brands</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>
              Three specialists, <span className="italic text-brand-gold">working as one.</span>
            </h2>
            <p className={`${BODY} mt-6`}>
              Each brand has its own experts. When a project needs all three, they plan it together. Madio Architectural
              Plasters also supplies projects across India and couriers mock-up boards to architecture offices nationwide.
            </p>
          </div>
          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-3">
            {BRANDS.map((b) => (
              <Link key={b.key} to={b.href} className="group bg-charcoal text-white p-8 lg:p-10 flex flex-col min-h-[320px] reveal-on-scroll">
                <img src={LOGOS[b.key].src} alt={b.name} className={`${LOGOS[b.key].h} w-auto self-start`} loading="lazy" decoding="async" />
                <p className="mt-8 text-sm text-white/65 font-light leading-relaxed flex-grow">{b.summary}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-gold group-hover:text-white transition-colors">
                  Explore {b.name.replace(" (MAP)", "")} <ArrowUpRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhoWeWorkWith className="bg-white border-y border-black/5" />

      <ProjectJourney className="bg-warm-white" />

      <section className={`${SECTION} bg-white border-y border-black/5`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-5">
            <Eyebrow>The people behind MADIO</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>A small team you get to know.</h2>
            <p className={`${BODY} mt-6`}>
              Design consultants at the Experience Center, MAP's own applicators and specialist-trained installation teams
              for door and window systems.
            </p>
          </div>
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-3">
            <img src={portalImg} width={2200} height={1224} alt="Sculpted plaster portals behind a coral sofa at the Madio Experience Center" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
            <img src={rakingImg} width={1200} height={1512} alt="Wall art on a plaster wall at the Madio Experience Center" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover" />
            <img src={terraceImg} alt="A terrace wall finished in MAP plaster on site" loading="lazy" decoding="async" className="aspect-[3/4] w-full object-cover hidden sm:block" />
          </div>
        </div>
      </section>

      <SustainabilityTeaser />

      {/* Where to find us */}
      <section className={`${SECTION} bg-warm-white`}>
        <div className={`${CONTAINER} grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20`}>
          <div>
            <Eyebrow>Visit us</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>
              See, touch and compare <span className="italic text-brand-gold">in one place.</span>
            </h2>
            <p className={`${BODY} mt-6 max-w-md`}>
              Walk in, or book a private design consultation for you and your client.{" "}
              <Link to="/architects" className="text-brand-black underline underline-offset-4 hover:text-brand-gold">
                Architects and designers
              </Link>{" "}
              can also register with our trade desk.
            </p>
          </div>
          <div className="border-t border-black/10 pt-8 md:border-t-0 md:pt-0 md:border-l md:pl-12">
            <p className="font-serif text-2xl font-light text-brand-black">{EXPERIENCE_CENTER.name}</p>
            <address className="not-italic mt-4 text-base text-brand-grey font-light leading-relaxed">{EXPERIENCE_CENTER.fullAddress}</address>
            <p className="mt-3 text-sm text-brand-grey font-light">{EXPERIENCE_CENTER.hours}</p>
            <p className="mt-4 text-sm text-brand-black font-light tabular">
              {PHONES.map((p, i) => (
                <React.Fragment key={p.tel}>
                  {i > 0 && " · "}
                  <a href={`tel:${p.tel}`} className="hover:text-brand-gold">
                    {p.label}
                  </a>
                </React.Fragment>
              ))}
              <br />
              <a href={`mailto:${EMAIL}`} className="hover:text-brand-gold">
                {EMAIL}
              </a>
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link to="/visit" className={btn.primary}>
                Book a visit <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/contact" className={btn.secondary}>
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
            Questions about <span className="italic text-brand-gold">MADIO.</span>
          </>
        }
      />
    </div>
  );
};
