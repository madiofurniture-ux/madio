import React from "react";
import { useSearchParams } from "react-router-dom";
import { Clock, Download, MapPin, MessageCircle, Navigation, Phone } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { visitFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { LeadForm } from "../components/LeadForm";
import { ProjectJourney } from "../components/StorySections";
import { BRANDS, EXPERIENCE_CENTER, PHONES, whatsappLink } from "../data/business";
import heroImg from "../assets/furniture/home-hero.jpeg";
import { BROCHURE_NOTE, BROCHURE_URL } from "../lib/brochure";

const ROLES = ["Homeowner", "Architect", "Interior designer", "Builder / developer", "Other"];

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
        },
        faqJsonLd(visitFaqs),
      ],
    },
  );

  const [params] = useSearchParams();
  const roleParam = params.get("role") || "";
  const role = ROLES.find((r) => r.toLowerCase() === roleParam.toLowerCase()) ?? ROLES[0];

  return (
    <div className="bg-[#F4F1EA]">
      {/* Hero */}
      <section className="relative bg-[#121212] text-white pt-40 pb-20 md:pt-48 md:pb-28 px-6 md:px-12 overflow-hidden">
        <img
          src={heroImg}
          alt=""
          aria-hidden="true"
          fetchPriority="high"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#121212] via-[#121212]/55 to-[#121212]/35" />
        <div className="relative max-w-5xl mx-auto">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans text-[#C5A059] block mb-6">
            Shilpa Hills, Kondapur · Hyderabad
          </span>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-light leading-[1.08]">
            Visit the Madio <span className="italic text-[#C5A059]">Experience Center.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-sm md:text-lg font-light text-[#F4F1EA]/90 leading-relaxed">
            See, touch and compare furniture, plaster finishes and door and window systems in one place. Walk in any day
            from 10 AM to 8 PM, or book a slot and we'll have a design consultant ready for you.
          </p>
          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href="#book"
              className="inline-flex items-center justify-center px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-all duration-300"
            >
              Book a visit
            </a>
            <a
              href={EXPERIENCE_CENTER.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-white/70 text-white hover:bg-white hover:text-[#121212] transition-all duration-300"
            >
              <Navigation size={13} /> Get directions
            </a>
          </div>
        </div>
      </section>

      {/* Practical details */}
      <section className="bg-[#121212] text-[#F4F1EA] border-t border-[#2A2A2A]">
        <dl className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-px bg-[#2A2A2A]">
          <div className="bg-[#121212] p-8 md:p-10 flex gap-4">
            <MapPin size={18} className="text-[#C5A059] shrink-0 mt-1" />
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] font-sans text-[#C5A059]">Address</dt>
              <dd className="mt-2 font-light leading-relaxed text-sm">
                {EXPERIENCE_CENTER.streetLine},<br />
                {EXPERIENCE_CENTER.locality}
              </dd>
            </div>
          </div>
          <div className="bg-[#121212] p-8 md:p-10 flex gap-4">
            <Clock size={18} className="text-[#C5A059] shrink-0 mt-1" />
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] font-sans text-[#C5A059]">Hours</dt>
              <dd className="mt-2 font-light text-sm">Every day, 10:00 AM – 8:00 PM</dd>
            </div>
          </div>
          <div className="bg-[#121212] p-8 md:p-10 flex gap-4">
            <Phone size={18} className="text-[#C5A059] shrink-0 mt-1" />
            <div>
              <dt className="text-[10px] uppercase tracking-[0.28em] font-sans text-[#C5A059]">Call</dt>
              <dd className="mt-2 font-light text-sm flex flex-col gap-0.5">
                {PHONES.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-[#C5A059]">
                    {p.label}
                  </a>
                ))}
              </dd>
            </div>
          </div>
        </dl>
      </section>

      {/* What you'll see */}
      <section className="py-20 md:py-24 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug max-w-2xl">
            Everything from all three brands, <span className="italic text-[#C5A059]">under one roof.</span>
          </h2>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
            {BRANDS.map((b) => (
              <div key={b.key} className="bg-white border border-[#EBE8E2] p-7">
                <h3 className="font-serif text-xl font-light text-[#121212]">{b.name}</h3>
                <p className="mt-3 text-sm text-[#6B6B6B] font-light leading-relaxed">{b.summary}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-sm text-[#6B6B6B] font-light leading-relaxed max-w-2xl">
            Sit on the sofa, run a hand over the plaster, slide the door. Bring a floor plan, drawings, site photos or
            rough measurements and we can talk specifics: which pieces fit, which finish suits each wall, and which
            system suits each opening. We listen first, then suggest.
          </p>
        </div>
      </section>

      <ProjectJourney
        title={
          <>
            What happens <span className="italic text-[#C5A059]">after your visit.</span>
          </>
        }
      />

      {/* Brochure */}
      <section className="py-14 md:py-16 px-6 md:px-12 bg-[#C4B9A8]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-3 text-[#121212]/70">
              Before you come
            </span>
            <p className="text-2xl md:text-3xl font-serif font-light text-[#121212] leading-snug">
              Look through all three brands at your own pace, then bring your questions to the Experience Center.
            </p>
            <p className="mt-3 text-xs text-[#121212]/70 font-light">{BROCHURE_NOTE}</p>
          </div>
          <a
            href={BROCHURE_URL}
            download
            className="shrink-0 inline-flex items-center gap-2 bg-[#121212] text-white px-8 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#C5A059] transition-colors duration-300"
          >
            Download the brochure <Download size={12} />
          </a>
        </div>
      </section>

      {/* Booking */}
      <section id="book" className="bg-white border-t border-[#EBE8E2] py-20 md:py-28 px-6 md:px-12 scroll-mt-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <aside className="lg:col-span-4 space-y-6">
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-snug">
              Book your <span className="italic text-[#C5A059]">consultation slot.</span>
            </h2>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
              Pick a day and a time. The team will confirm by phone or WhatsApp. Architects and designers are welcome
              to bring their clients.
            </p>
            <a
              href={whatsappLink("Hello MADIO, I'd like to book a visit to the Experience Center.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 text-xs uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#128C7E] transition-colors"
            >
              <MessageCircle size={14} /> Book on WhatsApp instead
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
                  options: [
                    "All three brands",
                    "Madio Furniture",
                    "Madio Architectural Plasters (MAP)",
                    "Madio Doors and Windows",
                  ],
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
            Before you <span className="italic text-[#C5A059]">come in.</span>
          </>
        }
      />
    </div>
  );
};
