import React, { useEffect } from "react";
import { useSearchParams, useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { collectionFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { imperialOf } from "../lib/units";
import { whatsappLink } from "../data/business";
import {
  MAP_BASE,
  collectionPath,
  collectionsData,
  familyOf,
  finishPhoto,
  finishesInFamily,
  hasValue,
  materialFamilies,
  relatedFinishes,
  type Collection,
} from "../components/map/mapData";
import {
  FinishCard,
  MapEnquiryBand,
  MapPageIntro,
  PhotoComingSoon,
  PlacementTags,
  bodyCls,
  btnPrimary,
  btnSecondary,
  container,
  eyebrowCls,
  h2Cls,
} from "../components/map/MapUI";

const SPEC_PROPS: { key: keyof Collection["specs"]; name: string }[] = [
  { key: "application", name: "Application" },
  { key: "thickness", name: "Application thickness" },
  { key: "substrate", name: "Compatible substrate" },
  { key: "coverage", name: "Average coverage" },
  { key: "voc", name: "VOC rating" },
  { key: "packageSizes", name: "Package sizes" },
  { key: "recommendedTools", name: "Recommended tools" },
];

const crumbsBase = [
  { name: "Madio Architectural Plasters", path: MAP_BASE },
  { name: "Collections", path: `${MAP_BASE}/products` },
];

// Search and AI answer engines read each finish as its own page: one URL,
// its own title, the specs as Product properties, and its FAQs.
function collectionMeta(c: Collection) {
  const path = collectionPath(c.id);
  const props = SPEC_PROPS.filter((p) => hasValue(c.specs[p.key])).map((p) => ({
    "@type": "PropertyValue",
    name: p.name,
    value: c.specs[p.key],
  }));
  if (hasValue(c.shadesCount)) props.push({ "@type": "PropertyValue", name: "Range", value: c.shadesCount });
  if (hasValue(c.shadePrefix)) props.push({ "@type": "PropertyValue", name: "Shade codes", value: c.shadePrefix });
  // A placeholder is not a product photo, so it is not offered to search
  // engines or link previews as one.
  const photo = c.photoPending ? undefined : c.image;
  const family = familyOf(c);
  return {
    ...(photo ? { image: photo } : {}),
    jsonLd: [
      breadcrumbJsonLd([...crumbsBase, { name: c.name, path }]),
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: `${c.name} ${c.tagline}`,
        url: absoluteUrl(path),
        ...(photo ? { image: absoluteUrl(photo) } : {}),
        description: c.description,
        category: family ? `Decorative wall and floor finishes > ${family.label}` : "Decorative wall and floor finishes",
        brand: { "@type": "Brand", name: "Madio Architectural Plasters" },
        ...(props.length ? { additionalProperty: props } : {}),
      },
      faqJsonLd(collectionFaqs(c)),
    ],
  };
}

const listMeta = {
  jsonLd: [
    breadcrumbJsonLd(crumbsBase),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: "MAP collections",
      numberOfItems: collectionsData.length,
      itemListElement: collectionsData.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        url: absoluteUrl(collectionPath(c.id)),
        item: {
          "@type": "Product",
          name: `${c.name} ${c.tagline}`,
          description: c.description,
          brand: { "@type": "Brand", name: "Madio Architectural Plasters" },
          ...(c.photoPending ? {} : { image: absoluteUrl(c.image) }),
        },
      })),
    },
  ],
};

export const Products: React.FC = () => {
  const { collectionId } = useParams<{ collectionId?: string }>();
  const [searchParams] = useSearchParams();
  const legacyId = searchParams.get("collection");

  const active = collectionsData.find((c) => c.id === collectionId);

  usePageMeta(
    active
      ? `${active.name} ${active.tagline}, Hyderabad | Madio Architectural Plasters`
      : "MAP Collections: All 14 Plaster, Microcement & Facade Finishes | Hyderabad",
    active
      ? `${active.name} by Madio Architectural Plasters (MAP): ${active.tagline.toLowerCase()}${hasValue(active.shadesCount) ? `, ${active.shadesCount}` : ""}. Published specs, shade range and samples at the Kondapur, Hyderabad Experience Center.`
      : `The complete Madio Architectural Plasters (MAP) index, grouped by material: ${collectionsData.map((c) => c.name).join(", ")}. Specs, shades and samples in Hyderabad.`,
    active ? collectionMeta(active) : listMeta
  );

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [collectionId]);

  // Old links used ?collection=<id>; send them to the collection's own page.
  if (!collectionId && legacyId && collectionsData.some((c) => c.id === legacyId)) {
    return <Navigate to={collectionPath(legacyId)} replace />;
  }
  if (collectionId && !active) {
    return <Navigate to={`${MAP_BASE}/products`} replace />;
  }

  return active ? <FinishDetail c={active} /> : <CollectionsIndex />;
};

/* ---------------------------------------------------------------- index */

const CollectionsIndex: React.FC = () => (
  <div className="bg-warm-white">
    <MapPageIntro
      eyebrow="Collection index"
      title={<>The MAP <span className="italic text-brand-gold">collections</span></>}
      lead={`All ${collectionsData.length} Madio Architectural Plasters finishes, grouped by material. Open any finish for its published specification, shade range and where it can be used, then ask for a sample board to see it in your own light.`}
      aside={
        <nav aria-label="Jump to a material family" className="flex flex-wrap gap-2 lg:justify-end">
          {materialFamilies.map((f) => (
            <a
              key={f.id}
              href={`#${f.id}`}
              className="px-3 py-2 text-[10px] uppercase tracking-[0.2em] border border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black transition-colors"
            >
              {f.label}
            </a>
          ))}
        </nav>
      }
    />
    <div className={`${container} py-20 lg:py-28 space-y-20`}>
      {materialFamilies.map((f) => {
        const finishes = finishesInFamily(f.id);
        return (
          <section key={f.id} id={f.id} className="scroll-mt-28" aria-labelledby={`h-${f.id}`}>
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-black/10 pb-6 mb-10 reveal-on-scroll">
              <h2 id={`h-${f.id}`} className="md:col-span-5 font-serif font-light text-3xl md:text-4xl text-brand-black">
                {f.label}
                <span className="ml-3 align-middle text-[11px] font-sans uppercase tracking-[0.2em] text-brand-gold">
                  {finishes.length}
                </span>
              </h2>
              <p className="md:col-span-7 text-sm md:text-base text-brand-grey leading-relaxed md:text-right md:self-end">{f.blurb}</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {finishes.map((c) => (
                <FinishCard key={c.id} c={c} slot={0} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
    <MapEnquiryBand
      eyebrow="Not sure which finish?"
      title={<>Send us the room, <span className="italic text-brand-gold">we will shortlist</span></>}
      body="Share a photo, a drawing or a mood board and tell us where the surface is going. We will suggest two or three finishes from the range that suit it, and show you them on boards or at the Experience Center."
      whatsappText="Hello Madio Architectural Plasters, please help me shortlist a finish for my project."
    />
  </div>
);

/* --------------------------------------------------------------- detail */

const FinishDetail: React.FC<{ c: Collection }> = ({ c }) => {
  const family = familyOf(c);
  const main = finishPhoto(c, 0);
  const detail = finishPhoto(c, 1);
  const specRows = SPEC_PROPS.filter((p) => p.key !== "application" && hasValue(c.specs[p.key]));
  const related = relatedFinishes(c, 3);
  const faqs = collectionFaqs(c);
  const quote = `/contact?source=map&collection=${c.id}`;

  return (
    <div className="bg-warm-white">
      {/* HERO */}
      <section className="pt-32 lg:pt-40 pb-16 lg:pb-24">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-[11px] uppercase tracking-[0.2em] text-brand-grey mb-10">
            <Link to={MAP_BASE} className="hover:text-brand-black">MAP</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link to={`${MAP_BASE}/products`} className="hover:text-brand-black">Collections</Link>
            {family && (
              <>
                <ChevronRight size={12} aria-hidden="true" />
                <Link to={`${MAP_BASE}/products#${family.id}`} className="hover:text-brand-black">{family.label}</Link>
              </>
            )}
            <ChevronRight size={12} aria-hidden="true" />
            <span className="text-brand-black" aria-current="page">{c.name}</span>
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
            <div className="lg:col-span-7 order-1 lg:order-2">
              <div className="aspect-[4/3] lg:aspect-[5/4] overflow-hidden bg-[#EBE6DC]">
                {main ? (
                  <img
                    src={main}
                    alt={`${c.name} ${c.tagline.toLowerCase()} by Madio Architectural Plasters`}
                    fetchPriority="high"
                    decoding="async"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <PhotoComingSoon name={c.name} className="w-full h-full" />
                )}
              </div>
            </div>
            <div className="lg:col-span-5 order-2 lg:order-1">
              <span className={eyebrowCls}>{family ? family.label : "Madio Architectural Plasters"}</span>
              <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-brand-black mt-5">{c.name}</h1>
              <p className="text-[12px] uppercase tracking-[0.25em] text-brand-gold mt-4">{c.tagline}</p>
              <p className={`${bodyCls} mt-7`}>{c.description}</p>
              <div className="mt-7">
                <PlacementTags id={c.id} />
              </div>
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                <Link to={quote} className={btnPrimary}>
                  Request a quote <ArrowRight size={14} />
                </Link>
                <a
                  href={whatsappLink(`Hello Madio Architectural Plasters, I'd like a sample board of ${c.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnSecondary}
                >
                  <MessageCircle size={14} /> Ask for a sample
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* HOW IT IS APPLIED + SPEC */}
      <section className="py-20 lg:py-28 bg-white border-y border-black/10">
        <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
          <div className="lg:col-span-5 reveal-on-scroll">
            <span className={eyebrowCls}>How it is applied</span>
            <h2 className={`${h2Cls} text-brand-black mt-5`}>
              Built up <span className="italic text-brand-gold">by hand</span>
            </h2>
            {hasValue(c.specs.application) ? (
              <p className={`${bodyCls} mt-6`}>{c.specs.application}</p>
            ) : (
              <p className={`${bodyCls} mt-6`}>
                Application details for {c.name} are shared with each project. Ask the team, or see the sample boards at
                the Experience Center.
              </p>
            )}
            <div className="mt-10 aspect-[4/3] overflow-hidden bg-[#EBE6DC]">
              {detail && detail !== main ? (
                <img
                  src={detail}
                  alt={`${c.name} texture close-up`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              ) : (
                <PhotoComingSoon name={`${c.name} close-up`} className="w-full h-full" />
              )}
            </div>
          </div>
          <div className="lg:col-span-7 reveal-on-scroll">
            <span className={eyebrowCls}>Technical specification</span>
            {specRows.length > 0 ? (
              <>
                <dl className="mt-6 border-t border-black/10">
                  {specRows.map((p) => {
                    const value = c.specs[p.key];
                    const imperial = imperialOf(value);
                    return (
                      <div key={p.key} className="grid grid-cols-1 sm:grid-cols-12 gap-1 sm:gap-6 py-5 border-b border-black/10">
                        <dt className="sm:col-span-4 text-[11px] uppercase tracking-[0.2em] text-brand-grey pt-0.5">{p.name}</dt>
                        <dd className="sm:col-span-8 text-base text-brand-black leading-relaxed">
                          {value}
                          {imperial && <span className="block text-xs text-brand-grey mt-1">{imperial}</span>}
                        </dd>
                      </div>
                    );
                  })}
                </dl>
                <p className="mt-4 text-xs text-brand-grey leading-relaxed">
                  Metric values are the specification; imperial figures are conversions for reference.
                </p>
              </>
            ) : (
              <p className={`${bodyCls} mt-6`}>
                The full technical data sheet for {c.name} is being prepared. We share thickness, coverage and substrate
                guidance for your project on request.
              </p>
            )}

            {/* Shade card */}
            <div className="mt-14">
              <span className={eyebrowCls}>Shade card</span>
              <div className="mt-6 grid grid-cols-2 gap-px bg-black/10 border border-black/10">
                <div className="bg-warm-white p-6">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-grey">Range</span>
                  <span className="block font-serif font-light text-3xl text-brand-black mt-2">
                    {hasValue(c.shadesCount) ? c.shadesCount : "On request"}
                  </span>
                </div>
                <div className="bg-warm-white p-6">
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-brand-grey">Shade codes</span>
                  <span className="block font-mono text-sm text-brand-black mt-3">
                    {hasValue(c.shadePrefix) ? c.shadePrefix : "Shared with the shade card"}
                  </span>
                </div>
              </div>
              <p className="mt-4 text-xs text-brand-grey leading-relaxed">
                Shades are chosen from the physical shade card, at the Experience Center or on a sample board sent to you,
                because a screen cannot show a plaster's true colour and depth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RELATED */}
      <section className="py-20 lg:py-28">
        <div className={container}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10 reveal-on-scroll">
            <div>
              <span className={eyebrowCls}>{family ? `More in ${family.label}` : "Related finishes"}</span>
              <h2 className={`${h2Cls} text-brand-black mt-5`}>
                Finishes to <span className="italic text-brand-gold">compare</span>
              </h2>
            </div>
            <Link to={`${MAP_BASE}/products`} className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors">
              All {collectionsData.length} finishes <ArrowRight size={13} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <FinishCard key={r.id} c={r} slot={0} showSummary={false} />
            ))}
          </div>
          <p className="mt-10 text-sm text-brand-grey">
            Planning the openings too?{" "}
            <Link to="/doors-windows/systems" className="text-brand-black underline decoration-brand-gold underline-offset-4 hover:text-brand-gold">
              See Madio Doors &amp; Windows aluminium systems
            </Link>
            .
          </p>
        </div>
      </section>

      <FaqSection
        items={faqs}
        eyebrow={`${c.name} questions`}
        title={<>About <span className="italic text-[#C5A059]">{c.name}</span>.</>}
      />

      <MapEnquiryBand
        eyebrow={`Specify ${c.name}`}
        title={<>See {c.name} <span className="italic text-brand-gold">in your own light</span></>}
        body={`Ask for a quote or a mock-up board of ${c.name} in your shade, or walk into the Experience Center in Kondapur, where every MAP finish is on display.`}
        collectionId={c.id}
        whatsappText={`Hello Madio Architectural Plasters, I'd like to know more about ${c.name}.`}
      />
    </div>
  );
};
