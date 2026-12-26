import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Download, FileText, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { architectFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { LeadForm } from "../components/LeadForm";
import { BRANDS, EXPERIENCE_CENTER, whatsappLink } from "../data/business";
import { collectionsData } from "../data/collections";
import furnitureImg from "../assets/core/architects-daybed.webp";
import mapImg from "../assets/map-sites/showroom-mirrors.webp";
import heroImg from "../assets/map-sites/showroom-raking-light.webp";
import dwImg from "../assets/dw2026/slidefold.webp";
import { BROCHURE_NOTE, BROCHURE_URL } from "../lib/brochure";
import { GROW_TOGETHER } from "../data/story";
import { CONTAINER, PageHero, btn } from "../components/core/ui";

const BRAND_IMAGES: Record<string, { src: string; alt: string; next: { label: string; to: string } }> = {
  furniture: {
    src: furnitureImg,
    alt: "A Madio Furniture cane-and-timber daybed with linen cushions",
    next: { label: "Browse furniture", to: "/furniture" },
  },
  map: {
    src: mapImg,
    alt: "Three mirrors on a plaster wall at the Madio Experience Center",
    next: { label: "Specs for every finish", to: "/map/products" },
  },
  "doors-windows": {
    src: dwImg,
    alt: "A Madio aluminium slide-and-fold door system",
    next: { label: "Doors & Windows for architects", to: "/doors-windows/architects" },
  },
};

// How a project runs with MADIO. Each step restates something the site
// already offers: consultations at the Experience Center, MAP sample boards,
// D&W technical coordination, project quotations, in-house MAP application
// and D&W installation through to handover.
const STEPS = [
  {
    title: "Register your practice",
    text: "Send your details once below. You get one point of contact across furniture, finishes and doors and windows, someone who knows your projects by name.",
  },
  {
    title: "A private consultation with your client",
    text: "Book a slot and a consultant will have the pieces, finishes and systems your scheme needs ready to review side by side. Open every day from 10 AM to 8 PM.",
  },
  {
    title: "Samples in your own light",
    text: "MAP couriers custom mock-up boards to architecture offices across India, so you can judge a finish in your studio before a wall is touched. Specs for every finish are online.",
  },
  {
    title: "Systems chosen opening by opening",
    text: "Door and window systems recommended for each opening by use, orientation and climate, with profiles, glazing, hardware and finishes reviewed together and drawings for approval.",
  },
  {
    title: "Measured, itemised quotations",
    text: "Our team measures on site and quotes from your drawings, finish schedule or window schedule, itemised opening by opening rather than from a public price list.",
  },
  {
    title: "Execution and handover",
    text: "MAP finishes are applied by our own team. Doors and windows are fitted by specialist-trained teams, with a quality audit and warranty documented per system at handover.",
  },
];

// Downloads and references. An item with `file` is a direct download; one
// with `to` links to a page; one with neither is shared on request. Add the
// company brochure here as { file: "/resources/<name>.pdf" } once it exists.
const RESOURCES: { title: string; note: string; file?: string; to?: string }[] = [
  {
    title: "Madio company brochure",
    note: BROCHURE_NOTE,
    file: BROCHURE_URL,
  },
  {
    title: "Doors & Windows technical data",
    note: "Sizes, glass, rollers and wind load for all 19 systems. 2 pages.",
    file: "/resources/madio-doors-windows-technical-data.pdf",
  },
  {
    title: "Doors & Windows opening types catalogue",
    note: "49 opening options, PDF.",
    file: "/resources/madio-opening-types-49-options.pdf",
  },
  {
    title: "Doors & Windows technical resources",
    note: "Profiles, sections, glass, hardware and finishes.",
    to: "/doors-windows/resources",
  },
  {
    title: `MAP finishes: ${collectionsData.length} specification pages`,
    note: "Coverage, shades, build-up and a specification clause, plus care notes.",
    to: "/map/products",
  },
  {
    title: "MAP technical data",
    note: "Build-ups for 20 finishes, with coverage, shades and packs. 4 pages.",
    file: "/resources/madio-map-technical-data.pdf",
  },
  {
    title: "Door and window system finder",
    note: "Enter the shutter size and see which systems reach it.",
    to: "/doors-windows/systems",
  },
  {
    title: "MAP shade library",
    note: "Shade cards by code, on screen.",
    to: "/map/colors",
  },
  {
    title: "Furniture catalogue and dimension sheets",
    note: "For any piece in the collection, on request.",
  },
];

export const Architects: React.FC = () => {
  usePageMeta(
    "For Architects & Interior Designers | MADIO Hyderabad Trade Programme",
    "Grow and let grow: specify furniture, Madio Architectural Plasters (microcement, Venetian plaster) and aluminium doors and windows from one Hyderabad partner, with client visits at the Kondapur Experience Center, sample boards couriered across India and trade partner terms.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "For Architects & Designers", path: "/architects" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "For Architects & Interior Designers",
          url: absoluteUrl("/architects"),
          about: { "@id": absoluteUrl("/#organization") },
          audience: {
            "@type": "BusinessAudience",
            audienceType: "Architects, interior designers, builders and developers",
          },
        },
        faqJsonLd(architectFaqs),
      ],
    },
  );

  return (
    <div className="bg-warm-white">
      <PageHero
        eyebrow="Architects · Interior designers · Builders"
        title={
          <>
            Your design, <span className="italic text-brand-gold">carried through.</span>
          </>
        }
        intro={
          <p>
            You bring the vision. We help it arrive on site intact: furniture, wall and floor finishes, and door and
            window systems specified with one team, shown to your client side by side at our Experience Center in
            Hyderabad, and backed by samples and specifications for your drawings.
          </p>
        }
        image={heroImg}
        imageAlt="Wall art on a warm plaster wall under raking light at the Madio Experience Center"
        actions={
          <>
            <a href="#register" className={btn.primaryOnDark}>
              Register your practice <ArrowRight size={13} aria-hidden="true" />
            </a>
            <Link to="/visit?role=Architect" className={btn.secondaryOnDark}>
              Book a client visit
            </Link>
          </>
        }
      />

      {/* Grow and let grow */}
      <section id="grow" className="bg-white border-b border-[#EBE8E2] py-20 lg:py-28 scroll-mt-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
          <div className="lg:col-span-5">
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
              {GROW_TOGETHER.eyebrow}
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
              We grow <span className="italic text-[#C5A059]">when you grow.</span>
            </h2>
            <p className="mt-6 text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">{GROW_TOGETHER.intro}</p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <a href="#register" className={btn.primary}>
                Grow with us <ArrowRight size={12} aria-hidden="true" />
              </a>
              <Link to="/sustainability" className={btn.secondary}>
                How we build green
              </Link>
            </div>
          </div>
          <ul className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#EBE8E2] border border-[#EBE8E2] self-start">
            {GROW_TOGETHER.points.map((p, i) => (
              <li key={p.title} className="bg-[#F4F1EA] p-8 reveal-on-scroll">
                <span className="text-[10px] font-mono text-[#C5A059] block mb-3">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-serif font-light text-[#121212] mb-2">{p.title}</h3>
                <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Three brands to specify */}
      <section className="py-20 lg:py-28">
        <div className={CONTAINER}>
          <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
            What you can specify
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1] max-w-2xl">
            Three brands, <span className="italic text-[#C5A059]">one specification partner.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANDS.map((b) => {
              const img = BRAND_IMAGES[b.key];
              return (
                <article key={b.key} className="group bg-white border border-black/10 flex flex-col reveal-on-scroll">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EBE8E2]">
                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="media-zoom w-full h-full object-cover" />
                  </div>
                  <div className="p-7 flex flex-col flex-grow">
                    <h3 className="font-serif text-2xl font-light text-[#121212]">{b.name}</h3>
                    <p className="mt-3 text-sm text-[#6B6B6B] font-light leading-relaxed flex-grow">{b.summary}</p>
                    <Link
                      to={img.next.to}
                      className="mt-6 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] hover:text-[#121212]"
                    >
                      {img.next.label} <ArrowUpRight size={12} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* How the trade programme works */}
      <section className="bg-white border-y border-[#EBE8E2] py-20 lg:py-28">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12`}>
          <div className="lg:col-span-4">
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
              How it works
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
              From first brief <span className="italic text-[#C5A059]">to handover.</span>
            </h2>
            <p className="mt-6 text-sm text-[#6B6B6B] font-light leading-relaxed">
              Specify a whole space with one partner. The same small team follows your project from the first client
              visit to the day the keys are handed over, so nothing is lost between vendors.
            </p>
          </div>
          <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
            {STEPS.map((s, i) => (
              <li key={s.title} className="bg-[#F4F1EA] p-8">
                <span className="text-[10px] font-mono text-[#C5A059] block mb-3">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="text-xl font-serif font-light text-[#121212] mb-2">{s.title}</h3>
                <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Builders and developers */}
      <section className="py-16 lg:py-20 bg-charcoal text-white">
        <div className={`${CONTAINER} flex flex-col md:flex-row md:items-center justify-between gap-8`}>
          <div className="max-w-2xl">
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-3 text-brand-gold">
              Builders and developers
            </span>
            <p className="text-2xl md:text-3xl font-serif font-light text-white leading-snug">
              Furnishing, finishing and glazing a residential project? Ask about furniture packages planned per flat,
              alongside finishes and openings for the whole building.
            </p>
          </div>
          <a
            href="#register"
            className={`shrink-0 ${btn.primaryOnDark}`}
          >
            Discuss a project <ArrowRight size={12} />
          </a>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 lg:py-28">
        <div className={CONTAINER}>
          <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block mb-5 text-brand-gold">
            Specification resources
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
            Downloads and <span className="italic text-[#C5A059]">references.</span>
          </h2>
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
            {RESOURCES.map((r) => {
              const body = (
                <>
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="font-serif text-lg font-light text-[#121212] leading-snug">{r.title}</h3>
                    {r.file ? (
                      <Download size={16} className="text-[#C5A059] shrink-0 mt-1" />
                    ) : r.to ? (
                      <ArrowUpRight size={16} className="text-[#C5A059] shrink-0 mt-1" />
                    ) : (
                      <FileText size={16} className="text-[#C4B9A8] shrink-0 mt-1" />
                    )}
                  </div>
                  <p className="mt-2 text-xs text-[#6B6B6B] font-light leading-relaxed">{r.note}</p>
                  <span className="mt-4 block text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059]">
                    {r.file ? "Download PDF" : r.to ? "Open" : "Ask on WhatsApp"}
                  </span>
                </>
              );
              const cls = "block h-full bg-white p-7 hover:bg-[#F4F1EA] transition-colors duration-300";
              return (
                <li key={r.title}>
                  {r.file ? (
                    <a href={r.file} download className={cls}>
                      {body}
                    </a>
                  ) : r.to ? (
                    <Link to={r.to} className={cls}>
                      {body}
                    </Link>
                  ) : (
                    <a
                      href={whatsappLink(`Hello MADIO, please share the ${r.title.toLowerCase()}.`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cls}
                    >
                      {body}
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Registration / sample / visit form */}
      <section id="register" className="bg-white border-t border-[#EBE8E2] py-20 lg:py-28 scroll-mt-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 items-start`}>
          <aside className="lg:col-span-4 space-y-6">
            <span className="text-[11px] tracking-[0.3em] uppercase font-sans font-medium block text-brand-gold">
              Trade desk
            </span>
            <h2 className="text-4xl md:text-5xl font-serif font-light text-[#121212] leading-[1.1]">
              Register, request samples <span className="italic text-[#C5A059]">or book a visit.</span>
            </h2>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
              Tell us about your practice and the project. Practices outside Hyderabad and outside India are welcome:
              add your city and country.
            </p>
            <div className="text-sm text-[#121212] font-light leading-relaxed border-t border-[#EBE8E2] pt-6">
              <p>{EXPERIENCE_CENTER.name}</p>
              <p className="text-[#6B6B6B]">{EXPERIENCE_CENTER.fullAddress}</p>
              <p className="text-[#6B6B6B] mt-1">{EXPERIENCE_CENTER.hours}</p>
            </div>
            <a
              href={whatsappLink("Hello MADIO, I'm an architect / designer and would like to discuss a project.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] font-sans text-[#121212] hover:text-[#C5A059]"
            >
              <MessageCircle size={14} /> Talk to the trade desk on WhatsApp
            </a>
          </aside>
          <div className="lg:col-span-8">
            <LeadForm
              title="Trade enquiry"
              subject="Architect / designer enquiry"
              source="architects"
              interestedIn={{ field: "interest" }}
              emailRequired
              fields={[
                { name: "firm", label: "Practice / firm", required: true },
                {
                  name: "role",
                  label: "You are",
                  type: "select",
                  options: ["Architect", "Interior designer", "Builder / developer", "Project management consultant", "Other"],
                },
                { name: "city", label: "City", required: true },
                { name: "country", label: "Country", initial: "India" },
                {
                  name: "request",
                  label: "I'd like to",
                  type: "select",
                  options: [
                    "Register my practice",
                    "Book a client visit",
                    "Request MAP sample boards",
                    "Request specifications / drawings",
                    "Discuss a project",
                  ],
                },
                {
                  name: "interest",
                  label: "Interested in",
                  type: "select",
                  options: [
                    "All three brands",
                    "Madio Furniture",
                    "Madio Architectural Plasters (MAP)",
                    "Madio Doors and Windows",
                  ],
                },
                {
                  name: "projectType",
                  label: "Project type",
                  type: "select",
                  options: ["Apartment", "Villa / independent house", "Residential development", "Hospitality", "Office / commercial", "Other"],
                },
                { name: "visitDate", label: "Preferred visit date (optional)", type: "date" },
                {
                  name: "message",
                  label: "Project notes",
                  type: "textarea",
                  placeholder: "Location, stage, areas, finishes or openings involved, timeline…",
                },
              ]}
              submitLabel="Send to the trade desk"
              successTitle="Thank you. The trade desk has your details."
              successText="The MADIO team will contact you to confirm your registration, samples or visit."
            />
          </div>
        </div>
      </section>

      <FaqSection
        items={architectFaqs}
        eyebrow="For design professionals"
        title={
          <>
            Working <span className="italic text-[#C5A059]">with MADIO.</span>
          </>
        }
      />
    </div>
  );
};
