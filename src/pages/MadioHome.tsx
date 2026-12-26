import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle, Phone, Star } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { faqJsonLd, absoluteUrl, SITE_URL } from "../lib/seo";
import { homeFaqs } from "../data/faqs";
import { EXPERIENCE_CENTER, PHONES, BRANDS, whatsappLink } from "../data/business";
import { GOOGLE_RATING, GOOGLE_REVIEWS_URL } from "../data/reviews";
import { FaqSection } from "../components/FaqSection";
import { GoogleReviews } from "../components/GoogleReviews";
import { LeadForm } from "../components/LeadForm";
import { ArrowLink, BODY, BODY_DARK, CONTAINER, Eyebrow, H1, H2, SECTION, btn } from "../components/core/ui";

// Official division logos (src/assets/brand, from Drive "MADIO Brand Logos (Official)").
import furnitureLogo from "../assets/brand/madio-furniture-logo-cream.webp";
import mapLogo from "../assets/brand/map-logo-white.webp";
import dwLogo from "../assets/brand/madio-doors-windows-logo-gold.webp";

// Photos: one per slot, none of them the division landings' own hero photos.
import heroFurniture from "../assets/core/home-furniture-daybed.webp";
import heroMap from "../assets/map-sites/showroom-portal.webp";
import heroDw from "../assets/dw2026/project-luxury-residence-sliding-2.webp";
import rowFurniture from "../assets/core/home-furniture-terrace.webp";
import rowMap from "../assets/core/home-map-bath.webp";
import rowDw from "../assets/doors-windows/glass-partitions.jpeg";
import showroomImg from "../assets/map-sites/showroom-sofa.webp";
import architectsImg from "../assets/core/home-architects-corridor.webp";

const TITLE = "Madio Gruppo | Furniture, Architectural Plasters & Doors and Windows in Hyderabad";
const DESCRIPTION =
  "MADIO, Hyderabad: Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows under one roof at the Experience Center in Kondapur. Open daily 10 AM to 8 PM.";

const brand = (key: string) => BRANDS.find((b) => b.key === key)!;

const HERO_PANELS = [
  { key: "furniture", to: "/furniture", logo: furnitureLogo, logoH: "h-6", img: heroFurniture, alt: "A Madio Furniture daybed with cushions in a softly lit living room", label: "Furniture" },
  { key: "map", to: "/map", logo: mapLogo, logoH: "h-8", img: heroMap, alt: "Sculpted plaster portals behind a coral sofa at the Madio Experience Center", label: "Architectural Plasters" },
  { key: "doors-windows", to: "/doors-windows", logo: dwLogo, logoH: "h-8", img: heroDw, alt: "Floor-to-ceiling aluminium sliding doors opening a living room to the outside", label: "Doors & Windows" },
];

const DIVISION_ROWS = [
  {
    key: "furniture",
    eyebrow: "Madio Furniture",
    title: "Pieces to live with, for homes and hospitality.",
    img: rowFurniture,
    alt: "Woven outdoor chairs and tables on a cafe terrace",
    links: [
      { label: "Beds", to: "/furniture/beds" },
      { label: "Daybeds", to: "/furniture/daybeds" },
      { label: "Office Furniture & Sofa", to: "/furniture/office-furniture-sofa" },
      { label: "Outdoor", to: "/furniture/outdoor" },
      { label: "Mirrors", to: "/furniture/mirrors" },
      { label: "Wall Art", to: "/furniture/wall-art" },
    ],
    cta: { label: "Explore Madio Furniture", to: "/furniture" },
  },
  {
    key: "map",
    eyebrow: "Madio Architectural Plasters (MAP)",
    title: "Walls and floors with depth you can feel.",
    img: rowMap,
    alt: "A green Venetian plaster wall above a timber bathtub",
    links: [
      { label: "All 23 finishes", to: "/map/products" },
      { label: "Cimento microcement", to: "/map/products/cimento" },
      { label: "Marbre Venetian plaster", to: "/map/products/marbre" },
      { label: "Exterior Stucco", to: "/map/products/exterior-stucco" },
      { label: "Technical data", to: "/map/technical-data" },
      { label: "Gallery", to: "/map/gallery" },
    ],
    cta: { label: "Explore MAP", to: "/map" },
  },
  {
    key: "doors-windows",
    eyebrow: "Madio Doors and Windows",
    title: "Slim aluminium systems that frame the view.",
    img: rowDw,
    alt: "Aluminium-framed glass partition doors in a bright interior",
    links: [
      { label: "Architectural Systems", to: "/doors-windows/systems" },
      { label: "Design & Materials", to: "/doors-windows/design-materials" },
      { label: "Technical Resources", to: "/doors-windows/resources" },
      { label: "For Architects", to: "/doors-windows/architects" },
      { label: "Discuss a Project", to: "/doors-windows/consultation" },
    ],
    cta: { label: "Explore Doors & Windows", to: "/doors-windows" },
  },
];

const REASONS = [
  {
    n: "01",
    title: "One team, three trades",
    text: "Furniture, wall and floor finishes, and aluminium openings planned together, so fewer vendors meet on your site and the details line up.",
  },
  {
    n: "02",
    title: "See it before you choose",
    text: "Every brand is on display in Kondapur. Sit on the sofa, run a hand along the plaster, slide the door, then decide.",
  },
  {
    n: "03",
    title: "Finishes by our own hands",
    text: "Madio Architectural Plasters are supplied and laid by our own applicators, so the wall you approved on a mock-up board is the wall you get.",
  },
  {
    n: "04",
    title: "Made to the opening",
    text: "Every door and window is measured on site and produced to its built dimensions, with a 10-year warranty documented per system.",
  },
];

export const MadioHome: React.FC = () => {
  usePageMeta(TITLE, DESCRIPTION, {
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": `${SITE_URL}/#home`,
        url: `${SITE_URL}/`,
        name: TITLE,
        description: DESCRIPTION,
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        hasPart: BRANDS.map((b) => ({ "@type": "WebPage", name: b.name, url: absoluteUrl(b.href) })),
      },
      faqJsonLd(homeFaqs),
    ],
  });

  return (
    <div className="bg-warm-white">
      {/* ============================ HERO ============================ */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        <div className={`${CONTAINER} pt-32 lg:pt-40 pb-12 lg:pb-16`}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end animate-fade-in-up">
            <div className="lg:col-span-8">
              <Eyebrow>Madio Gruppo · Kondapur, Hyderabad</Eyebrow>
              <h1 className={`${H1} mt-6 text-white`}>
                Furniture, finishes and openings, <span className="italic text-brand-gold">designed together.</span>
              </h1>
            </div>
            <div className="lg:col-span-4">
              <p className={BODY_DARK}>
                Three brands under one roof: Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows.
                One team for the pieces you live with, the walls around them and the openings that frame the light.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link to="/visit" className={btn.primaryOnDark}>
                  Book a visit <ArrowRight size={13} aria-hidden="true" />
                </Link>
                <a href="#divisions" className={btn.secondaryOnDark}>
                  Explore the brands
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Triptych: one panel per division */}
        <div className={`${CONTAINER} pb-16 lg:pb-24`}>
          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {HERO_PANELS.map((p, i) => (
              <li key={p.key}>
                <Link
                  to={p.to}
                  className="group relative block overflow-hidden aspect-[16/10] sm:aspect-[3/4] lg:aspect-[4/5] bg-white/5"
                  aria-label={brand(p.key).name}
                >
                  <img
                    src={p.img}
                    alt={p.alt}
                    {...(i === 0 ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
                    decoding="async"
                    className="media-zoom absolute inset-0 w-full h-full object-cover"
                  />
                  <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
                    <img src={p.logo} alt="" aria-hidden="true" className={`${p.logoH} w-auto`} decoding="async" />
                    <p className="mt-5 text-sm text-white/70 font-light leading-relaxed max-w-xs hidden lg:block">{brand(p.key).summary.split(",").slice(0, 3).join(",")}.</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-white group-hover:text-brand-gold transition-colors">
                      {p.label} <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {/* Quick facts — each one published elsewhere on the site */}
          <dl className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-t border-white/10">
            {[
              { k: "Brands", v: "Three", s: "Furniture · MAP · Doors & Windows" },
              { k: "Experience Center", v: "Kondapur", s: "Shilpa Hills, Hyderabad" },
              { k: "Open", v: "Every day", s: "10:00 AM to 8:00 PM" },
              { k: "Google rating", v: `${GOOGLE_RATING} / 5`, s: "From MADIO's Google listing" },
            ].map((f) => (
              <div key={f.k} className="pt-6 pr-6 pb-2">
                <dt className="text-[10px] uppercase tracking-[0.25em] text-white/45">{f.k}</dt>
                <dd className="mt-2 font-serif font-light text-3xl text-white">{f.v}</dd>
                <dd className="mt-1 text-xs text-white/45 font-light">{f.s}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ============================ DIVISIONS ============================ */}
      <section id="divisions" className={`${SECTION} bg-warm-white`}>
        <div className={CONTAINER}>
          <div className="max-w-3xl reveal-on-scroll">
            <Eyebrow>Our brands</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>Three specialists, one address.</h2>
            <p className={`${BODY} mt-6`}>
              Each brand has its own range, its own experts and its own pages. Together they let a home, a villa or a
              hotel be specified by one team, from the sofa to the plaster to the sliding door.
            </p>
          </div>

          <div className="mt-16 lg:mt-20 space-y-20 lg:space-y-28">
            {DIVISION_ROWS.map((d, i) => (
              <article key={d.key} className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center reveal-on-scroll">
                <Link
                  to={d.cta.to}
                  className={`group relative block overflow-hidden aspect-[4/3] lg:col-span-7 ${i % 2 ? "lg:order-2" : ""}`}
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img src={d.img} alt={d.alt} loading="lazy" decoding="async" className="media-zoom absolute inset-0 w-full h-full object-cover" />
                </Link>
                <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1" : ""}`}>
                  <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">{d.eyebrow}</p>
                  <h3 className="mt-5 font-serif font-light text-3xl md:text-4xl leading-tight text-brand-black">{d.title}</h3>
                  <p className="mt-5 text-base leading-relaxed text-brand-grey font-light">{brand(d.key).summary}</p>
                  <ul className="mt-8 grid grid-cols-2 border-t border-black/10">
                    {d.links.map((l) => (
                      <li key={l.to} className="border-b border-black/10">
                        <Link to={l.to} className="group flex items-center justify-between gap-2 py-3 pr-3 text-sm text-brand-black font-light hover:text-brand-gold transition-colors">
                          {l.label}
                          <ArrowUpRight size={13} className="text-black/30 group-hover:text-brand-gold transition-colors" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link to={d.cta.to} className={`${btn.primary} mt-8`}>
                    {d.cta.label} <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ============================ WHY MADIO ============================ */}
      <section className={`${SECTION} bg-white border-y border-black/5`}>
        <div className={CONTAINER}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-5 reveal-on-scroll">
              <Eyebrow>Why MADIO</Eyebrow>
              <h2 className={`${H2} mt-6 text-brand-black`}>Fewer hand-offs. Better details.</h2>
            </div>
            <p className={`${BODY} lg:col-span-6 lg:col-start-7 self-end reveal-on-scroll`}>
              The places where furniture meets a wall, and a wall meets a window, are where projects usually lose their
              finish. Keeping all three under one roof is how MADIO keeps them sharp.
            </p>
          </div>
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 hairline-grid border border-black/10">
            {REASONS.map((r) => (
              <li key={r.n} className="bg-white p-8 lg:p-10 reveal-on-scroll">
                <span className="font-serif text-brand-gold text-2xl font-light">{r.n}</span>
                <h3 className="mt-6 font-serif font-light text-2xl text-brand-black leading-snug">{r.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-brand-grey font-light">{r.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============================ EXPERIENCE CENTER ============================ */}
      <section className="bg-charcoal text-white">
        <img src={showroomImg} width={2000} height={1256} alt="Wall art above a leather sofa on a trowelled plaster wall at the Madio Experience Center, Kondapur" loading="lazy" decoding="async" className="w-full h-[46vh] lg:h-[64vh] object-cover" />
        <div className={`${CONTAINER} ${SECTION} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
          <div className="lg:col-span-6 reveal-on-scroll">
            <Eyebrow>The Experience Center</Eyebrow>
            <h2 className={`${H2} mt-6 text-white`}>
              Come and see all three, <span className="italic text-brand-gold">in Kondapur.</span>
            </h2>
            <p className={`${BODY_DARK} mt-6 max-w-lg`}>
              Furniture, plaster finishes and door and window systems side by side. Bring a floor plan or a few photos of
              your space, and a design consultant will help you put it together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link to="/visit" className={btn.primaryOnDark}>
                Book a visit <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <a
                href={whatsappLink("Hello MADIO, I'd like to visit the Experience Center in Kondapur.")}
                target="_blank"
                rel="noopener noreferrer"
                className={btn.secondaryOnDark}
              >
                <MessageCircle size={14} aria-hidden="true" /> WhatsApp to plan
              </a>
            </div>
          </div>
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10 self-start reveal-on-scroll">
            <div className="bg-charcoal p-8">
              <MapPin size={18} className="text-brand-gold" aria-hidden="true" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white">Address</p>
              <address className="not-italic mt-3 text-sm text-white/65 font-light leading-relaxed">
                {EXPERIENCE_CENTER.streetLine},<br />
                {EXPERIENCE_CENTER.locality}
              </address>
              <a href={EXPERIENCE_CENTER.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-gold hover:text-white">
                Get directions <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            </div>
            <div className="bg-charcoal p-8">
              <Clock size={18} className="text-brand-gold" aria-hidden="true" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white">Hours</p>
              <p className="mt-3 text-sm text-white/65 font-light leading-relaxed tabular">
                Every day
                <br />
                10:00 AM to 8:00 PM
              </p>
              <p className="mt-5 text-xs text-white/45 font-light">Walk-ins welcome.</p>
            </div>
            <div className="bg-charcoal p-8 sm:col-span-2">
              <Phone size={18} className="text-brand-gold" aria-hidden="true" />
              <p className="mt-5 text-[11px] uppercase tracking-[0.22em] text-white">Call</p>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm text-white/80 font-light tabular">
                {PHONES.map((p) => (
                  <li key={p.tel}>
                    <a href={`tel:${p.tel}`} className="hover:text-brand-gold">
                      {p.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ============================ ARCHITECTS ============================ */}
      <section className={`${SECTION} bg-warm-white`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center`}>
          <div className="lg:col-span-6 relative overflow-hidden aspect-[4/5] sm:aspect-[4/3] lg:aspect-[4/5] reveal-on-scroll">
            <img
              src={architectsImg}
              alt="A long corridor finished in grey microcement with a timber bench"
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-6 reveal-on-scroll">
            <Eyebrow>Grow and let grow · For architects &amp; interior designers</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>We grow when you grow.</h2>
            <p className={`${BODY} mt-6`}>
              Specify three trades with one partner. Your design leads, and we help it reach the site the way you drew
              it: private consultations for you and your client, MAP mock-up boards to judge in your own light, and door
              and window systems recommended opening by opening, with drawings for approval.
            </p>
            <ul className="mt-8 space-y-3 text-sm text-brand-black font-light">
              {[
                "Trade registration and a single point of contact",
                "Physical MAP mock-up boards, couriered to studios across India",
                "Itemised project quotations and site measurement",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-2.5 w-4 h-px bg-brand-gold shrink-0" />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link to="/architects#grow" className={btn.primary}>
                Grow and let grow <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <Link to="/architects#register" className={btn.secondary}>
                Register your studio
              </Link>
            </div>
          </div>
        </div>
      </section>

      <GoogleReviews />

      <FaqSection items={homeFaqs} eyebrow="Good to know" title="Questions before you visit" />

      {/* ============================ ENQUIRY ============================ */}
      <section id="enquire" className={`${SECTION} bg-warm-white border-t border-black/5`}>
        <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
          <div className="lg:col-span-5 reveal-on-scroll">
            <Eyebrow>Start a conversation</Eyebrow>
            <h2 className={`${H2} mt-6 text-brand-black`}>Tell us about your space.</h2>
            <p className={`${BODY} mt-6`}>
              A room, a whole home or a hotel lobby: send a few lines and the right specialist will reply by phone,
              WhatsApp or email. Prefer to talk now? Call or message us directly.
            </p>
            <ul className="mt-10 space-y-4">
              <li>
                <a href={`tel:${PHONES[0].tel}`} className="flex items-center gap-4 text-brand-black hover:text-brand-gold transition-colors">
                  <span className="w-11 h-11 inline-flex items-center justify-center border border-black/10">
                    <Phone size={16} aria-hidden="true" />
                  </span>
                  <span className="text-base font-light tabular">{PHONES[0].label}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink("Hello MADIO, I have an enquiry.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 text-brand-black hover:text-brand-gold transition-colors"
                >
                  <span className="w-11 h-11 inline-flex items-center justify-center border border-black/10">
                    <MessageCircle size={16} aria-hidden="true" />
                  </span>
                  <span className="text-base font-light">WhatsApp us</span>
                </a>
              </li>
              <li>
                <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 text-brand-black hover:text-brand-gold transition-colors">
                  <span className="w-11 h-11 inline-flex items-center justify-center border border-black/10">
                    <Star size={16} aria-hidden="true" />
                  </span>
                  <span className="text-base font-light">Read our Google reviews</span>
                </a>
              </li>
            </ul>
            <ArrowLink to="/contact" className="mt-10">
              All contact details
            </ArrowLink>
          </div>
          <div className="lg:col-span-7">
            <LeadForm
              id="home-enquiry"
              title="Send an enquiry"
              intro="A few details are enough. The right specialist will get back to you."
              subject="Website enquiry: madio.io home"
              source="home"
              interestedIn={{ field: "interest" }}
              fields={[
                {
                  name: "interest",
                  label: "Interested in",
                  type: "select",
                  options: [
                    "Madio Furniture",
                    "Madio Architectural Plasters (MAP)",
                    "Madio Doors and Windows",
                    "More than one brand",
                  ],
                  wide: true,
                },
                { name: "city", label: "City", placeholder: "e.g. Hyderabad" },
                {
                  name: "project",
                  label: "Project type",
                  type: "select",
                  options: ["Home / apartment", "Villa", "Office", "Hotel / hospitality", "Other"],
                },
                { name: "message", label: "Tell us a little more", type: "textarea", placeholder: "Rooms, timelines, anything that helps." },
              ]}
              submitLabel="Send enquiry"
              successTitle="Thank you, we have your enquiry."
              successText="The MADIO team will reply by phone, WhatsApp or email."
            />
          </div>
        </div>
      </section>
    </div>
  );
};
