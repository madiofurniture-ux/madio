import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Clock, MapPin, MessageCircle, Navigation } from "lucide-react";
import { furnitureCategories } from "../data/furniture";
import type { FurnitureCategoryMeta } from "../data/furniture";
import { EXPERIENCE_CENTER, whatsappLink } from "../data/business";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd, faqJsonLd, absoluteUrl } from "../lib/seo";
import { responsiveImg } from "../lib/image";
import { FaqSection } from "../components/FaqSection";
import { FurnitureEnquiry } from "../components/furniture/FurnitureEnquiry";
import { DivisionLinks } from "../components/furniture/DivisionLinks";
import { PhotoPlaceholder } from "../components/furniture/PhotoPlaceholder";
import { furnitureFaqs } from "../components/furniture/furnitureFaqs";
import {
  FURNITURE_HOME,
  categoryPath,
  categoryThumbnail,
  familiesIn,
  familiesOf,
  formatCount,
  getCategory,
  visibleProducts,
  withPhoto,
} from "../components/furniture/catalog";
import heroImg from "../assets/furniture/home-hero.jpeg";
import furnitureLogo from "../assets/brand/madio-furniture-logo-cream.webp";

// ---------------------------------------------------------------------------
// Data derived from the catalogue (nothing typed by hand)
// ---------------------------------------------------------------------------

const allVisible = furnitureCategories.flatMap((c) => withPhoto(visibleProducts(c)));
const liveCategories = furnitureCategories.filter((c) => withPhoto(visibleProducts(c)).length > 0);
const isLive = (c: FurnitureCategoryMeta | undefined): c is FurnitureCategoryMeta => !!c && liveCategories.includes(c);

// The n-th photographed piece of a category. n > 0 keeps it different from
// the category tile above, which shows the first photo; undefined when the
// category has no second photo (a placeholder renders instead).
const nthPhoto = (id: string, n: number): string | undefined => {
  const cat = getCategory(id);
  if (!cat) return undefined;
  const list = withPhoto(visibleProducts(cat));
  if (list.length < 2) return undefined;
  return list[Math.min(n, list.length - 1)].images[0];
};

const ROOMS: { title: string; line: string; categories: string[]; image: { cat: string; n: number } }[] = [
  {
    title: "Bedroom",
    line: "Bed frames in solid wood and upholstered construction, matching bedside tables, and daybeds in solid wood and cane.",
    categories: ["beds", "bedside-tables", "daybeds"],
    image: { cat: "beds", n: 3 },
  },
  {
    title: "Living",
    line: "Low coffee tables, decorative and full-length mirrors, wall art and statement clocks to finish the room.",
    categories: ["coffee-cafe-tables", "mirrors", "wall-art", "clocks"],
    image: { cat: "coffee-cafe-tables", n: 2 },
  },
  {
    title: "Workspace",
    line: "Executive desks, ergonomic office seating and sofa collections for studies, cabins and boardrooms.",
    categories: ["office-furniture-sofa"],
    image: { cat: "office-furniture-sofa", n: 1 },
  },
  {
    title: "Terrace & garden",
    line: "Weather-resistant pieces for terraces, pools and garden spaces, including rope-woven seating on metal frames.",
    categories: ["outdoor"],
    image: { cat: "outdoor", n: 1 },
  },
];

const HOSPITALITY: { label: string; cats: string[] }[] = [
  { label: "Rooms & suites", cats: ["beds", "bedside-tables", "mirrors"] },
  { label: "Offices & cabins", cats: ["office-furniture-sofa", "clocks", "wall-art"] },
  { label: "Cafes & lounges", cats: ["coffee-cafe-tables", "daybeds", "outdoor"] },
];

const STEPS = [
  {
    title: "Browse by code",
    text: "Every category and piece is online with its own reference code, so you can shortlist from home and share it with your architect or family.",
  },
  {
    title: "See it in person",
    text: "Walk into the Experience Center in Kondapur any day from 10 AM to 8 PM, no appointment needed, and sit on, touch and compare the pieces.",
  },
  {
    title: "Talk it through",
    text: "Bring a floor plan, a few photos or just an idea. A design consultant listens first, then shows you what suits the space and the options each piece offers.",
  },
  {
    title: "Get a quotation",
    text: "Send the codes you've chosen through the enquiry form or on WhatsApp and the team comes back to you with a quotation.",
  },
];

// ---------------------------------------------------------------------------
// Pieces
// ---------------------------------------------------------------------------

const CategoryTile: React.FC<{ cat: FurnitureCategoryMeta; large?: boolean }> = ({ cat, large }) => {
  const thumb = categoryThumbnail(cat);
  const count = withPhoto(visibleProducts(cat)).length;
  return (
    <Link
      to={categoryPath(cat.id)}
      className={`group relative flex flex-col bg-white border border-black/10 hover:border-brand-gold/50 transition-colors duration-500 reveal-on-scroll ${
        large ? "md:col-span-2" : ""
      }`}
    >
      <div className={`relative overflow-hidden bg-[#F6F3EC] ${large ? "aspect-[4/3] md:aspect-[16/8]" : "aspect-[4/3]"}`}>
        {thumb ? (
          <img
            {...responsiveImg(
              thumb,
              large ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw",
              800,
            )}
            alt={`${cat.name} from Madio Furniture`}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain p-6 md:p-10 mix-blend-multiply transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoPlaceholder />
        )}
      </div>
      <div className="flex flex-grow items-end justify-between gap-6 border-t border-black/10 p-6">
        <div>
          <h3 className="font-serif font-light text-2xl md:text-3xl text-brand-black group-hover:text-brand-gold transition-colors duration-300">
            {cat.name}
          </h3>
          {cat.description && <p className="mt-2 text-sm leading-relaxed text-brand-grey max-w-md">{cat.description}</p>}
        </div>
        <div className="shrink-0 text-right">
          <p className="text-[11px] uppercase tracking-[0.2em] text-brand-grey whitespace-nowrap">
            {count > 0 ? formatCount(count) : "Coming soon"}
          </p>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="ml-auto mt-2 text-brand-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>
    </Link>
  );
};

// ---------------------------------------------------------------------------
// Page
// ---------------------------------------------------------------------------

export const FurnitureLanding: React.FC = () => {
  usePageMeta(
    "Madio Furniture Hyderabad | Beds, Sofas, Daybeds, Tables & Decor",
    `Design-led furniture for homes and hospitality from Madio Furniture, Hyderabad: ${liveCategories
      .slice(0, 6)
      .map((c) => c.name.toLowerCase())
      .join(", ")} and more. Browse every piece by code, then see it at the Experience Center in Kondapur, open daily 10 AM to 8 PM.`,
    {
      image: heroImg,
      jsonLd: [
        faqJsonLd(furnitureFaqs),
        breadcrumbJsonLd([
          { name: "MADIO", path: "/" },
          { name: "Madio Furniture", path: FURNITURE_HOME },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: "Madio Furniture",
          url: absoluteUrl(FURNITURE_HOME),
          about: "Design-led furniture for residential and hospitality interiors",
          hasPart: liveCategories.map((c) => ({
            "@type": "CollectionPage",
            name: `${c.name} by Madio Furniture`,
            url: absoluteUrl(categoryPath(c.id)),
          })),
        },
      ],
    },
  );

  const families = familiesIn(allVisible, 3);
  const [featured, ...restCats] = liveCategories;
  const comingSoon = furnitureCategories.filter((c) => !liveCategories.includes(c));

  return (
    <div className="bg-warm-white">
      {/* ── HERO ─────────────────────────────────────────────────────── */}
      <section className="relative bg-charcoal text-white overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 pt-28 pb-16 lg:pt-36 lg:pb-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 animate-fade-in-up">
            <img src={furnitureLogo} alt="Madio Furniture" width={790} height={194} className="w-44 md:w-56 h-auto" />
            <p className="mt-10 text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Furniture · Hyderabad</p>
            <h1 className="mt-5 font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05]">
              Design-led furniture for <span className="italic text-brand-gold">homes and hospitality.</span>
            </h1>
            <p className="mt-8 text-base md:text-lg leading-relaxed text-white/70 max-w-xl">
              Pieces for bedrooms, living rooms, offices, terraces and hotel rooms, selected and finished for Indian
              interiors, and on display at the Kondapur Experience Center.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <a
                href="#collection"
                className="inline-flex items-center justify-center gap-3 bg-brand-gold text-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors duration-300"
              >
                Browse the collection <ArrowRight size={13} aria-hidden="true" />
              </a>
              <a
                href="#enquire"
                className="inline-flex items-center justify-center gap-3 border border-white/40 text-white px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
              >
                Enquire
              </a>
            </div>
          </div>
          <div className="lg:col-span-6">
            <figure>
              <div className="relative aspect-[3/2] overflow-hidden">
                <img
                  src={heroImg}
                  alt="Living room set with a mustard leather recliner sofa, matching armchair and a round black coffee table"
                  width={720}
                  height={480}
                  fetchPriority="high"
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </div>
              <figcaption className="mt-4 text-[11px] uppercase tracking-[0.2em] text-white/45">Living collection</figcaption>
            </figure>
          </div>
        </div>

        {/* Facts: counted from the live catalogue, or already published on the site */}
        <dl className="border-t border-white/10">
          <div className="mx-auto max-w-7xl grid grid-cols-2 md:grid-cols-4">
            {[
              ["Collections", `${liveCategories.length} categories`],
              ["Online", `${allVisible.length} pieces with photos`],
              ["Experience Center", "Kondapur, Hyderabad"],
              ["Open daily", "10 AM – 8 PM"],
            ].map(([label, value], i) => (
              <div
                key={label}
                className={`px-6 lg:px-10 py-7 border-white/10 ${i % 2 === 1 ? "border-l" : ""} ${
                  i >= 2 ? "border-t md:border-t-0" : ""
                } ${i === 2 ? "md:border-l" : ""}`}
              >
                <dt className="text-[11px] uppercase tracking-[0.3em] text-brand-gold">{label}</dt>
                <dd className="mt-2 font-serif text-xl font-light">{value}</dd>
              </div>
            ))}
          </div>
        </dl>
      </section>

      {/* ── COLLECTION ──────────────────────────────────────────────── */}
      <section id="collection" className="py-20 lg:py-28 scroll-mt-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">The collection</p>
              <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl text-brand-black">Shop by category.</h2>
            </div>
            <p className="text-base leading-relaxed text-brand-grey max-w-md">
              Open a category to browse every piece with its reference code, filter by material and enquire about the
              ones you like.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured && <CategoryTile cat={featured} large />}
            {restCats.map((c) => (
              <CategoryTile key={c.id} cat={c} />
            ))}
            {comingSoon.map((c) => (
              <CategoryTile key={c.id} cat={c} />
            ))}
          </div>
        </div>
      </section>

      {/* ── FOR THE HOME ───────────────────────────────────────────── */}
      <section className="bg-white border-t border-black/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">For the home</p>
          <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl text-brand-black max-w-2xl">Furnish room by room.</h2>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-black/10 border border-black/10">
            {ROOMS.map((room) => {
              const img = nthPhoto(room.image.cat, room.image.n);
              const cats = room.categories.map(getCategory).filter(isLive);
              return (
                <article key={room.title} className="bg-white flex flex-col reveal-on-scroll">
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#F6F3EC]">
                    {img ? (
                      <img
                        {...responsiveImg(img, "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw", 600)}
                        alt={`${room.title} furniture from Madio Furniture`}
                        loading="lazy"
                        decoding="async"
                        className="absolute inset-0 h-full w-full object-contain p-6 mix-blend-multiply"
                      />
                    ) : (
                      <PhotoPlaceholder />
                    )}
                  </div>
                  <div className="p-6 flex flex-col flex-grow">
                    <h3 className="font-serif font-light text-2xl text-brand-black">{room.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-brand-grey flex-grow">{room.line}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {cats.map((c) => (
                        <li key={c.id}>
                          <Link
                            to={categoryPath(c.id)}
                            className="inline-block border border-black/15 px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
                          >
                            {c.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOSPITALITY ───────────────────────────────────────────── */}
      <section className="bg-charcoal text-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">For hospitality & workplaces</p>
            <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl leading-[1.1]">
              One collection for <span className="italic text-brand-gold">the whole project.</span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-white/70">
              Hotel rooms, offices and cafes, specified from one catalogue with a code for every piece. Architects and
              interior designers can bring their clients to the Experience Center for a private consultation and
              build the shortlist together.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3">
              <Link
                to="/architects"
                className="inline-flex items-center justify-center gap-3 bg-brand-gold text-charcoal px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors duration-300"
              >
                For architects & designers <ArrowRight size={13} aria-hidden="true" />
              </Link>
              <a
                href="#enquire"
                className="inline-flex items-center justify-center border border-white/40 px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:border-brand-gold hover:text-brand-gold transition-colors duration-300"
              >
                Discuss a project
              </a>
            </div>
          </div>
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-px bg-white/10 border border-white/10">
            {HOSPITALITY.map((col) => (
              <div key={col.label} className="bg-charcoal p-7">
                <h3 className="font-serif text-2xl font-light">{col.label}</h3>
                <ul className="mt-6 space-y-3">
                  {col.cats
                    .map(getCategory)
                    .filter(isLive)
                    .map((c) => (
                      <li key={c.id}>
                        <Link
                          to={categoryPath(c.id)}
                          className="group flex items-center justify-between gap-3 border-b border-white/10 pb-3 text-sm text-white/70 hover:text-white transition-colors"
                        >
                          <span>{c.name}</span>
                          <ArrowRight size={12} aria-hidden="true" className="text-brand-gold transition-transform group-hover:translate-x-1" />
                        </Link>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── MATERIALS & OPTIONS ───────────────────────────────────── */}
      {families.length > 0 && (
        <section className="py-20 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Materials</p>
              <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl text-brand-black leading-[1.1]">
                What the pieces are <span className="italic text-brand-gold">made of.</span>
              </h2>
              <p className="mt-6 text-base md:text-lg leading-relaxed text-brand-grey">
                Counted from each piece's own specification. Where a piece offers options, such as wood type and stain,
                upholstery and colour, metal shade or a choice of marble, they are listed on its page.
              </p>
            </div>
            <ul className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-px bg-black/10 border border-black/10 self-start">
              {families.map(({ family, count }) => {
                const cats = liveCategories.filter((c) =>
                  withPhoto(visibleProducts(c)).some((p) => familiesOf(p).includes(family.key)),
                );
                return (
                  <li key={family.key} className="bg-warm-white p-6 reveal-on-scroll">
                    <div className="flex items-baseline justify-between gap-4">
                      <h3 className="font-serif text-2xl font-light text-brand-black">{family.label}</h3>
                      <span className="text-[11px] uppercase tracking-[0.2em] text-brand-grey">{formatCount(count)}</span>
                    </div>
                    <p className="mt-3 text-sm text-brand-grey leading-relaxed">
                      {cats.map((c, i) => (
                        <React.Fragment key={c.id}>
                          {i > 0 && " · "}
                          <Link
                            to={`${categoryPath(c.id)}?material=${family.key}`}
                            className="text-brand-black underline underline-offset-4 decoration-brand-gold/50 hover:text-brand-gold"
                          >
                            {c.name}
                          </Link>
                        </React.Fragment>
                      ))}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      )}

      {/* ── HOW IT WORKS ──────────────────────────────────────────── */}
      <section className="bg-white border-t border-black/10 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">How it works</p>
          <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl text-brand-black">From shortlist to quotation.</h2>
          <ol className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title} className="border-t border-brand-black pt-6 reveal-on-scroll">
                <span className="font-serif text-4xl font-light text-brand-gold">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-4 font-serif text-2xl font-light text-brand-black">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-brand-grey">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ── EXPERIENCE CENTER ─────────────────────────────────────── */}
      <section className="bg-[#D4C9B8] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-black/70 font-medium">Visit</p>
            <h2 className="mt-5 font-serif font-light text-4xl md:text-5xl lg:text-6xl text-brand-black leading-[1.05]">
              Sit on it before <span className="italic">you choose it.</span>
            </h2>
            <p className="mt-6 text-base md:text-lg leading-relaxed text-brand-black/70 max-w-xl">
              The furniture collection is on the floor at the Madio Experience Center, next to MAP finishes and door
              and window systems, so you can judge a bed, a table or a mirror against the walls and openings it will
              live with.
            </p>
          </div>
          <div className="lg:col-span-5 bg-warm-white p-8 md:p-10">
            <ul className="space-y-5 text-sm text-brand-black">
              <li className="flex gap-4">
                <MapPin size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" />
                <address className="not-italic leading-relaxed">
                  {EXPERIENCE_CENTER.streetLine},<br />
                  {EXPERIENCE_CENTER.locality}
                </address>
              </li>
              <li className="flex gap-4">
                <Clock size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-brand-gold" />
                <span>{EXPERIENCE_CENTER.hours} · walk-ins welcome</span>
              </li>
            </ul>
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link
                to="/visit"
                className="inline-flex items-center justify-center gap-2 bg-charcoal text-white px-5 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-charcoal transition-colors"
              >
                Book a visit
              </Link>
              <a
                href={EXPERIENCE_CENTER.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 border border-brand-black/70 px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <Navigation size={13} aria-hidden="true" /> Directions
              </a>
              <a
                href={whatsappLink("Hello Madio Furniture, I'd like to visit the Experience Center to see the furniture collection.")}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 inline-flex items-center justify-center gap-2 border border-brand-black/20 px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <MessageCircle size={13} aria-hidden="true" /> Tell us you're coming
              </a>
            </div>
          </div>
        </div>
      </section>

      <FaqSection
        items={furnitureFaqs}
        eyebrow="Furniture questions"
        title={
          <>
            Before you <span className="italic text-brand-gold">visit or enquire.</span>
          </>
        }
      />

      <FurnitureEnquiry source="furniture" />

      <DivisionLinks />
    </div>
  );
};
