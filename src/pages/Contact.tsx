import React from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle, Clock, Globe, PenTool, ArrowRight, Navigation } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { LeadForm } from "../components/LeadForm";
import { EMAIL, EXPERIENCE_CENTER, PHONES, mailtoLink, whatsappLink } from "../data/business";
import { CONTAINER, Eyebrow, H1, BODY_DARK, SECTION } from "../components/core/ui";

const INTERESTS = [
  "General enquiry",
  "Madio Furniture",
  "Madio Architectural Plasters (MAP)",
  "Madio Doors and Windows",
  "More than one brand",
];

export const Contact: React.FC = () => {
  usePageMeta(
    "Contact MADIO Hyderabad | Experience Center, Kondapur",
    "Visit or contact MADIO in Kondapur, Hyderabad: Experience Center open daily 10 AM to 8 PM. Call +91 99486 01899, WhatsApp, or send a request for furniture, plasters or doors and windows.",
    {
      jsonLd: [
        breadcrumbJsonLd([{ name: "Madio", path: "/" }, { name: "Contact", path: "/contact" }]),
        {
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact MADIO",
          url: absoluteUrl("/contact"),
          about: { "@id": absoluteUrl("/#organization") },
        },
      ],
    }
  );

  const [searchParams] = useSearchParams();
  const sourceParam = searchParams.get("source") || "";
  const categoryParam = searchParams.get("category") || "";
  const productParam = searchParams.get("product") || "";
  const collectionParam = searchParams.get("collection") || "";
  const systemParam = searchParams.get("system") || "";

  // Map source parameter to default interestedIn value
  let defaultInterest = INTERESTS[0];
  if (sourceParam === "furniture") defaultInterest = INTERESTS[1];
  else if (sourceParam === "map") defaultInterest = INTERESTS[2];
  else if (sourceParam === "doors-windows") defaultInterest = INTERESTS[3];

  // Pre-filled message context
  let initialMessage = "";
  if (sourceParam === "furniture") {
    initialMessage = "Enquiry regarding Madio Furniture";
    if (categoryParam) initialMessage += ` (Category: ${categoryParam})`;
    if (productParam) initialMessage += `, Product Code: ${productParam}`;
    initialMessage += ".\n\n";
  } else if (sourceParam === "map") {
    initialMessage = "Enquiry regarding Madio Architectural Plasters";
    if (collectionParam) initialMessage += ` (Collection: ${collectionParam})`;
    initialMessage += ".\n\n";
  } else if (sourceParam === "doors-windows") {
    initialMessage = "Enquiry regarding Madio Doors and Windows";
    if (systemParam) initialMessage += ` (System: ${systemParam})`;
    initialMessage += ".\n\n";
  }

  const channels = [
    {
      icon: MessageCircle,
      label: "WhatsApp",
      value: "+91 99486 01899",
      href: whatsappLink("Hello MADIO, I have an enquiry."),
      external: true,
    },
    { icon: Phone, label: "Call", value: PHONES[0].label, href: `tel:${PHONES[0].tel}` },
    { icon: Mail, label: "Email", value: EMAIL, href: mailtoLink("Enquiry from madio.io") },
    { icon: Navigation, label: "Directions", value: "Shilpa Hills, Kondapur", href: EXPERIENCE_CENTER.mapsUrl, external: true },
  ];

  return (
    <div className="bg-warm-white min-h-screen">
      {/* Hero with the four fastest ways to reach us */}
      <section className="bg-charcoal text-white pt-32 lg:pt-40 pb-16 lg:pb-20">
        <div className={CONTAINER}>
          <div className="max-w-3xl animate-fade-in-up">
            <Eyebrow>Contact MADIO</Eyebrow>
            <h1 className={`${H1} mt-6 text-white`}>
              Let's talk about <span className="italic text-brand-gold">your space.</span>
            </h1>
            <p className={`${BODY_DARK} mt-7 max-w-xl`}>
              Furniture, architectural plaster finishes or door and window systems: send an enquiry, message us on
              WhatsApp, or come to the Experience Center in Kondapur.
            </p>
          </div>
          <ul className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/10 border border-white/10">
            {channels.map((c) => (
              <li key={c.label}>
                <a
                  href={c.href}
                  {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col bg-charcoal p-7 hover:bg-white/[0.04] transition-colors"
                >
                  <c.icon size={18} className="text-brand-gold" aria-hidden="true" />
                  <span className="mt-5 text-[10px] uppercase tracking-[0.25em] text-white/50">{c.label}</span>
                  <span className="mt-2 text-base text-white font-light tabular group-hover:text-brand-gold transition-colors">{c.value}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Form + details */}
      <section id="form-section" className={`${SECTION} scroll-mt-20`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start`}>
          <div className="lg:col-span-7 lg:order-2">
            <LeadForm
              title="Enquiry form"
              subject="Website enquiry"
              source={sourceParam || "contact"}
              interestedIn={{ field: "interestedIn" }}
              fields={[
                {
                  name: "interestedIn",
                  label: "Interested in",
                  type: "select",
                  options: INTERESTS,
                  initial: defaultInterest,
                },
                {
                  name: "topic",
                  label: "Topic",
                  type: "select",
                  options: [
                    "Quote for my home or project",
                    "Architectural consultation",
                    "Showroom visit",
                    "Dealer / distribution enquiry",
                    "International / export enquiry",
                    "Product technical support",
                    "Career / applicator training",
                    "General question",
                  ],
                },
                { name: "city", label: "City" },
                { name: "country", label: "Country", initial: "India" },
                {
                  name: "message",
                  label: "Your message",
                  type: "textarea",
                  required: true,
                  initial: initialMessage,
                  placeholder: "What are you planning? Rooms, finishes, openings, timeline…",
                },
              ]}
              submitLabel="Send enquiry"
              successTitle="Thank you. Your enquiry has been sent."
              successText="A member of the MADIO team will call or email you. For a faster reply, message us on WhatsApp."
            />
          </div>

          <aside className="lg:col-span-5 lg:order-1 space-y-10">
            <div>
              <h2 className="font-serif font-light text-3xl text-brand-black">{EXPERIENCE_CENTER.name}</h2>
              <ul className="mt-6 space-y-5 text-sm font-light text-brand-black">
                <li className="flex gap-4">
                  <MapPin size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <address className="not-italic leading-relaxed">{EXPERIENCE_CENTER.fullAddress}</address>
                </li>
                <li className="flex gap-4">
                  <Clock size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{EXPERIENCE_CENTER.hours}</span>
                </li>
                <li className="flex gap-4">
                  <Phone size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="flex flex-col gap-1 tabular">
                    {PHONES.map((p) => (
                      <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-brand-gold">
                        {p.label}
                      </a>
                    ))}
                  </span>
                </li>
                <li className="flex gap-4">
                  <Mail size={18} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <a href={`mailto:${EMAIL}`} className="hover:text-brand-gold">
                    {EMAIL}
                  </a>
                </li>
              </ul>
            </div>

            <div className="border-t border-black/10">
              {[
                {
                  to: "/visit",
                  icon: Clock,
                  title: "Book a visit to the Experience Center",
                  text: "Pick a day and time and we'll have the right specialist ready for you.",
                },
                {
                  to: "/architects",
                  icon: PenTool,
                  title: "Architects and interior designers",
                  text: "Register as a trade partner, request samples and specification files.",
                },
              ].map((l) => (
                <Link key={l.to} to={l.to} className="group flex items-start gap-4 py-6 border-b border-black/10">
                  <l.icon size={18} className="text-brand-gold mt-1 shrink-0" aria-hidden="true" />
                  <span className="flex-grow">
                    <span className="block font-serif text-xl font-light text-brand-black group-hover:text-brand-gold transition-colors">{l.title}</span>
                    <span className="block text-sm text-brand-grey font-light mt-1">{l.text}</span>
                  </span>
                  <ArrowRight size={14} className="mt-2 text-black/30 group-hover:text-brand-gold transition-colors" aria-hidden="true" />
                </Link>
              ))}
              <a
                href={whatsappLink("Hello MADIO, I'm enquiring from outside India. Country: ")}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-4 py-6 border-b border-black/10"
              >
                <Globe size={18} className="text-brand-gold mt-1 shrink-0" aria-hidden="true" />
                <span className="flex-grow">
                  <span className="block font-serif text-xl font-light text-brand-black group-hover:text-brand-gold transition-colors">Enquiring from outside India?</span>
                  <span className="block text-sm text-brand-grey font-light mt-1">
                    Message us on WhatsApp or use the form with your country, and we'll reply by email.
                  </span>
                </span>
                <ArrowRight size={14} className="mt-2 text-black/30 group-hover:text-brand-gold transition-colors" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
};
