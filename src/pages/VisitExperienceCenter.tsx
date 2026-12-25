import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Clock, Download, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { visitFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { LeadForm } from "../components/LeadForm";
import { EXPERIENCE_CENTER, PHONES, whatsappLink } from "../data/business";
import portalImg from "../assets/map-sites/showroom-portal.webp";
import treeImg from "../assets/map-sites/showroom-tree.webp";
import mirrorsImg from "../assets/map-sites/showroom-mirrors.webp";
import rakingImg from "../assets/map-sites/showroom-raking-light.webp";
import { BROCHURE_NOTE, BROCHURE_URL } from "../lib/brochure";
import { BODY, BODY_DARK, CONTAINER, Eyebrow, H1, H2, SECTION, btn } from "../components/core/ui";

const ROLES = ["Homeowner", "Architect", "Interior designer", "Builder / developer", "Other"];

// What a visitor does at the Experience Center, per brand. Own wording for
// this page; the brand summaries live on the home and About pages.
const ON_DISPLAY = [
  {
    brand: "Madio Furniture",
    verb: "Sit, lie back, compare",
    text: "Try the beds, daybeds and sofas for comfort and scale, and see mirrors, wall art and clocks styled as they would be at home.",
    to: "/furniture",
  },
  {
    brand: "Madio Architectural Plasters (MAP)",
    verb: "Touch the finish",
    text: "Run a hand over microcement, Venetian plaster and stucco, see how each catches the light, and ask for a mock-up board to take away.",
    to: "/map",
  },
  {
    brand: "Madio Doors and Windows",
    verb: "Slide the door",
    text: "Feel how a slim sliding panel glides, compare frame sightlines and hardware, and talk through which system suits each opening.",
    to: "/doors-windows",
  },
];

const BRING = [
  "A floor plan or drawings, if you have them",
  "Photos or a short video of the space",
  "Rough measurements of rooms and openings",
  "Your architect or designer, if you work with one",
];

export const VisitExperienceCenter: React.FC = () => {
  usePageMeta(
    "Visit the Madio Experience Center, Kondapur Hyderabad | Book a Slot",
    "Visit the Madio Experience Center in Shilpa Hills, Kondapur, Hyderabad, open daily 10 AM to 8 PM: furniture, Madio Architectural Plasters and aluminium doors and windows on display. Walk in or book a consultation slot.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Madio", path: "/" },
          { name: "Visit the Experience Center", path: "/visit" },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "WebPage",
          name: "Visit the Madio Experience Center",
          url: absoluteUrl("/visit"),
          about: { "@id": absoluteUrl("/#organization") },
          potentialAction: { "@type": "ReserveAction", target: absoluteUrl("/visit#book"), name: "Book a visit" },
        },
        faqJsonLd(visitFaqs),
      ],
    },
  );

  const [params] = useSearchParams();
  const roleParam = params.get("role") || "";
  const role = ROLES.find((r) => r.toLowerCase() === roleParam.toLowerCase()) ?? ROLES[0];

  return (
    <div className="bg-warm-white">
      {/* Hero: the practical details are the hero */}
      <section className="relative bg-charcoal text-white pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end`}>
          <div className="lg:col-span-7 animate-fade-in-up">
            <Eyebrow>Shilpa Hills, Kondapur · Hyderabad</Eyebrow>
            <h1 className={`${H1} mt-6 text-white`}>
              Visit the Madio <span className="italic text-brand-gold">Experience Center.</span>
            </h1>
            <p className={`${BODY_DARK} mt-7 max-w-xl`}>
              Furniture, plaster finishes and door and window systems from all three brands, in one place. Walk in any
              day from 10 AM to 8 PM, or book a slot and a design consultant will be ready for you.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a href="#book" className={btn.primaryOnDark}>
                Book a visit <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a href={EXPERIENCE_CENTER.mapsUrl} target="_blank" rel="noopener noreferrer" className={btn.secondaryOnDark}>
                <Navigation size={13} aria-hidden="true" /> Get directions
              </a>
            </div>
          </div>
          <dl className="lg:col-span-5 border border-white/10 divide-y divide-white/10">
            <div className="p-7 flex gap-4">
              <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-brand-gold">Address</dt>
                <dd className="mt-2 text-sm text-white/80 font-light leading-relaxed">
                  {EXPERIENCE_CENTER.name}
                  <br />
                  {EXPERIENCE_CENTER.streetLine},<br />
                  {EXPERIENCE_CENTER.locality}
                </dd>
              </div>
            </div>
            <div className="p-7 flex gap-4">
              <Clock size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-brand-gold">Hours</dt>
                <dd className="mt-2 text-sm text-white/80 font-light tabular">Every day, 10:00 AM to 8:00 PM</dd>
              </div>
            </div>
            <div className="p-7 flex gap-4">
              <Phone size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <dt className="text-[10px] uppercase tracking-[0.28em] text-brand-gold">Call</dt>
                <dd className="mt-2 text-sm text-white/80 font-light flex flex-wrap gap-x-5 gap-y-1 tabular">
                  {PHONES.map((p) => (
                    <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-brand-gold">
                      {p.label}
                    </a>
                  ))}
                </dd>
              </div>
            </div>
          </dl>
        </div>
      </section>

      {/* What you'll do there */}
      <section className={`${SECTION} bg-warm-white`}>
        <div className={CONTAINER}>
          <div className="max-w-3xl">
            <Eyebrow>At the Experience Center</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>
              Decide with your hands, <span className="italic text-brand-gold">not a screen.</span>
            </h2>
          </div>
          <ol className="mt-14 grid grid-cols-1 md:grid-cols-3 hairline-grid border border-black/10">
            {ON_DISPLAY.map((d, i) => (
              <li key={d.brand} className="bg-white p-8 lg:p-10 flex flex-col reveal-on-scroll">
                <span className="font-serif text-brand-gold text-2xl font-light">0{i + 1}</span>
                <p className="mt-6 text-[10px] uppercase tracking-[0.25em] text-brand-grey">{d.brand}</p>
                <h3 className="mt-3 font-serif font-light text-3xl text-brand-black">{d.verb}</h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-grey font-light flex-grow">{d.text}</p>
                <Link to={d.to} className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-black hover:text-brand-gold">
                  Preview online <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ol>

          <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-3">
            <img src={portalImg} width={1600} height={891} alt="A coral leather sofa in front of sculpted plaster portals at the Madio Experience Center" loading="lazy" decoding="async" className="col-span-2 row-span-2 w-full h-full object-cover min-h-[280px]" />
            <img src={treeImg} width={1200} height={1674} alt="A daybed under the skylight tree at the Madio Experience Center" loading="lazy" decoding="async" className="row-span-2 w-full h-full object-cover" />
            <img src={mirrorsImg} width={1600} height={974} alt="Timber-framed mirrors on a trowelled plaster wall" loading="lazy" decoding="async" className="aspect-[4/3] w-full h-full object-cover" />
            <img src={rakingImg} width={1200} height={1512} alt="Wall art on a plaster wall lit from above, showing the trowel marks" loading="lazy" decoding="async" className="aspect-[4/3] w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* What to bring + brochure */}
      <section className={`${SECTION} bg-white border-y border-black/5`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
          <div className="lg:col-span-6">
            <Eyebrow>Make the most of it</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>What to bring.</h2>
            <p className={`${BODY} mt-6`}>
              The more we see of your space, the more specific we can be: which pieces fit, which finish suits each wall,
              and which system suits each opening. We listen first, then suggest.
            </p>
            <ul className="mt-8 border-t border-black/10">
              {BRING.map((b) => (
                <li key={b} className="flex gap-4 py-4 border-b border-black/10 text-base text-brand-black font-light">
                  <span aria-hidden="true" className="mt-3 w-5 h-px bg-brand-gold shrink-0" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-5 lg:col-start-8 bg-charcoal text-white p-8 lg:p-10 self-start">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold">Before you come</p>
            <p className="mt-5 font-serif font-light text-3xl leading-snug">
              Browse all three brands at your own pace, then bring your questions.
            </p>
            <p className="mt-4 text-xs text-white/50 font-light">{BROCHURE_NOTE}</p>
            <a href={BROCHURE_URL} download className={`${btn.primaryOnDark} mt-8`}>
              Download the brochure <Download size={13} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className={`${SECTION} bg-warm-white scroll-mt-24`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 items-start`}>
          <aside className="lg:col-span-4 space-y-6">
            <Eyebrow>Book a slot</Eyebrow>
            <h2 className={`${H2} text-brand-black`}>
              Book your <span className="italic text-brand-gold">consultation.</span>
            </h2>
            <p className="text-sm text-brand-grey font-light leading-relaxed">
              Pick a day and a time. The team will confirm by phone or WhatsApp. Architects and designers are welcome to
              bring their clients.
            </p>
            <a
              href={whatsappLink("Hello MADIO, I'd like to book a visit to the Experience Center.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle size={14} aria-hidden="true" /> Book on WhatsApp instead
            </a>
          </aside>
          <div className="lg:col-span-8">
            <LeadForm
              title="Visit request"
              subject="Experience Center visit request"
              source="visit"
              interestedIn={{ field: "interest" }}
              fields={[
                { name: "visitDate", label: "Preferred date", type: "date", required: true },
                {
                  name: "visitTime",
                  label: "Preferred time",
                  type: "select",
                  options: ["10 AM – 12 PM", "12 PM – 2 PM", "2 PM – 4 PM", "4 PM – 6 PM", "6 PM – 8 PM"],
                },
                { name: "role", label: "You are", type: "select", options: ROLES, initial: role },
                { name: "visitors", label: "Number of visitors", type: "select", options: ["1", "2", "3", "4", "5 or more"] },
                {
                  name: "interest",
                  label: "Interested in",
                  type: "select",
                  options: ["All three brands", "Madio Furniture", "Madio Architectural Plasters (MAP)", "Madio Doors and Windows"],
                },
                { name: "city", label: "City / country", initial: "Hyderabad, India" },
                {
                  name: "message",
                  label: "Anything we should prepare?",
                  type: "textarea",
                  placeholder: "Rooms, finishes or openings you're planning, project stage…",
                },
              ]}
              submitLabel="Request this slot"
              successTitle="Thank you. Your visit request is in."
              successText="The team will call or WhatsApp you to confirm the slot. You're also welcome to walk in any day from 10 AM to 8 PM."
            />
          </div>
        </div>
      </section>

      <FaqSection
        items={visitFaqs}
        eyebrow="Planning your visit"
        title={
          <>
            Before you <span className="italic text-brand-gold">come in.</span>
          </>
        }
      />
    </div>
  );
};
