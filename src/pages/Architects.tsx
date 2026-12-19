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
import furnitureImg from "../assets/furniture/home-hero.jpeg";
import mapImg from "../assets/products/cimento/3.jpg";
import dwImg from "../assets/dw2026/project-luxury-residence-sliding.webp";
import { BROCHURE_NOTE, BROCHURE_URL } from "../lib/brochure";

const ACCENT = "#C5A059";

const BRAND_IMAGES: Record<string, { src: string; alt: string; next: { label: string; to: string } }> = {
  furniture: {
    src: furnitureImg,
    alt: "Living room furnished by Madio Furniture",
    next: { label: "Browse furniture", to: "/#categories" },
  },
  map: {
    src: mapImg,
    alt: "Cimento microcement surface by Madio Architectural Plasters",
    next: { label: "Specs for every finish", to: "/map/products" },
  },
  "doors-windows": {
    src: dwImg,
    alt: "Madio slim sliding system across a full-width living room opening",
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
    note: "Thickness, substrates, coverage and VOC where published, plus FAQs.",
    to: "/map/products",
  },
  {
    title: "MAP colour library",
    note: "Shade references for each collection.",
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
    "Specify furniture, Madio Architectural Plasters (microcement, Venetian plaster) and aluminium doors and windows from one Hyderabad partner. Client visits at the Kondapur Experience Center, sample boards couriered across India, project quotes.",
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
    <div className="bg-[#F4F1EA]">
      {/* Hero */}
      <section className="relative bg-[#121212] text-white pt-40 pb-24 md:pt-48 md:pb-32 px-6 md:px-12 overflow-hidden">
        <img
          src={mapImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/60 to-[#121212]/40" />
        <div className="relative max-w-5xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans text-[#C5A059] block mb-6">
            Architects · Interior designers · Builders & developers
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.08]">
            Your design, <span className="italic text-[#C5A059]">carried through.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-sm md:text-lg font-light text-[#F4F1EA]/90 leading-relaxed">
            You bring the vision. We help it arrive on site intact: furniture, wall and floor finishes, and door and
            window systems specified with one team, shown to your client side by side at our Experience Center in
            Hyderabad, and backed by samples and specifications for your drawings.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#register"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-all duration-300"
            >
              Register your practice <ArrowRight size={12} />
            </a>
            <Link
              to="/visit?role=Architect"
              className="inline-flex items-center justify-center px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-white/70 text-white hover:bg-white hover:text-[#121212] transition-all duration-300"
            >
              Book a client visit
            </Link>
          </div>
        </div>
      </section>

      {/* Three brands to specify */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: ACCENT }}>
            What you can specify
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug max-w-2xl">
            Three brands, <span className="italic text-[#C5A059]">one specification partner.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANDS.map((b) => {
              const img = BRAND_IMAGES[b.key];
              return (
                <article key={b.key} className="bg-white border border-[#EBE8E2] flex flex-col">
                  <div className="aspect-[4/3] overflow-hidden bg-[#EBE8E2]">
                    <img src={img.src} alt={img.alt} loading="lazy" decoding="async" className="w-full h-full object-cover" />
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
      <section className="bg-white border-y border-[#EBE8E2] py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: ACCENT }}>
              How it works
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
              From first brief <span className="italic text-[#C5A059]">to handover.</span>
            </h2>
            <p className="mt-6 text-sm text-[#6B6B6B] font-light leading-relaxed">
              Specify a whole space with one partner. The same small team follows your project from the first client
              visit to the day the keys are handed over, so nothing is lost between vendors.
            </p>
            <p className="mt-4 text-sm text-[#6B6B6B] font-light leading-relaxed">
              Architects and designers who introduce clients to MADIO are recognised under our trade partner terms,
              which we share when you register.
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
      <section className="py-16 md:py-20 px-6 md:px-12 bg-[#C4B9A8]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-3 text-[#121212]/70">
              Builders and developers
            </span>
            <p className="text-2xl md:text-3xl font-serif font-light text-[#121212] leading-snug">
              Furnishing, finishing and glazing a residential project? Ask about furniture packages planned per flat,
              alongside finishes and openings for the whole building.
            </p>
          </div>
          <a
            href="#register"
            className="shrink-0 inline-flex items-center gap-2 bg-[#121212] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#C5A059] transition-colors duration-300"
          >
            Discuss a project <ArrowRight size={12} />
          </a>
        </div>
      </section>

      {/* Resources */}
      <section className="py-20 md:py-28 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: ACCENT }}>
            Specification resources
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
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
      <section id="register" className="bg-white border-t border-[#EBE8E2] py-20 md:py-28 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-4 space-y-6">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block" style={{ color: ACCENT }}>
              Trade desk
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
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
