import React, { useEffect, useMemo, useState } from "react";
import { useLocation, useSearchParams, useParams, Link, Navigate } from "react-router-dom";
import { ArrowRight, ChevronRight, MessageCircle } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { collectionFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { mapSystems, buildUpText } from "../data/mapSystems";
import { mapShades, shadesShown } from "../data/mapShades";
import { CopyBlock } from "../components/CopyBlock";
import { BuildUpExplorer, KeyData, ShadeCard, specClause } from "../components/map/MapTech";
import { whatsappLink } from "../data/business";
import {
  MAP_BASE,
  PLACEMENTS,
  collectionPath,
  collectionsData,
  familyOf,
  finishesInFamily,
  hasValue,
  materialFamilies,
  placements,
  relatedFinishes,
  type Collection,
  type Placement,
} from "../components/map/mapData";
import {
  FinishCard,
  FinishImage,
  MapEnquiryBand,
  MapPageIntro,
  bodyCls,
  btnPrimary,
  btnSecondary,
  container,
  h2Cls,
  sentence,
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

// What the finish page holds, for its search description. Only finishes with a
// build-up on file are said to have one.
function pageHolds(c: Collection): string {
  if (mapSystems[c.id]) return "Coat-by-coat build-up, consumption per m², pack sizes, shade card and a specification clause.";
  const parts = [
    hasValue(c.specs.coverage) && "coverage",
    hasValue(c.specs.packageSizes) && "pack sizes",
    hasValue(c.shadePrefix) && "shade codes",
  ].filter(Boolean);
  if (!parts.length) return "";
  const list = `${parts.join(", ")} and a specification clause.`;
  return list.charAt(0).toUpperCase() + list.slice(1);
}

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
  for (const b of mapSystems[c.id]?.buildUps ?? []) {
    props.push({ "@type": "PropertyValue", name: `Build-up: ${b.label}`, value: buildUpText(b) });
  }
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
      faqJsonLd(collectionFaqs(c, mapSystems[c.id])),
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
      : `MAP Finishes: ${collectionsData.length} Plaster, Microcement & Facade Systems | Hyderabad`,
    active
      ? `${active.name} by Madio Architectural Plasters (MAP): ${active.tagline.toLowerCase()}${hasValue(active.shadesCount) ? `, ${active.shadesCount}` : ""}.${pageHolds(active) && ` ${pageHolds(active)}`} Samples in Kondapur, Hyderabad.`
      : `The complete Madio Architectural Plasters (MAP) index, grouped by material: ${collectionsData.map((c) => c.name).join(", ")}. Specs, shades and samples in Hyderabad.`,
    active ? collectionMeta(active) : listMeta
  );

  const { hash } = useLocation();
  useEffect(() => {
    const target = hash && !collectionId ? document.getElementById(hash.slice(1)) : null;
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [collectionId, hash]);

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

const CollectionsIndex: React.FC = () => {
  const [where, setWhere] = useState<"All" | Placement>("All");
  const matches = useMemo(
    () => (where === "All" ? collectionsData : collectionsData.filter((c) => placements[c.id]?.includes(where))),
    [where]
  );
  const ids = new Set(matches.map((c) => c.id));

  return (
    <div className="bg-warm-white">
      <MapPageIntro
        eyebrow="The range"
        title={<>{collectionsData.length} finishes, <span className="italic text-brand-gold">by material</span></>}
        lead="Choose by what the surface is made of, or filter by where it is going. Each finish opens as a data sheet, with coats in order, consumption, pack sizes and shades where they are published."
      />
      <div className="sticky top-[64px] z-30 bg-warm-white/95 backdrop-blur border-b border-black/10">
        <div className={`${container} flex items-center gap-2 overflow-x-auto py-4`} role="group" aria-label="Filter finishes by where they are used">
          {(["All", ...PLACEMENTS] as const).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={where === p}
              onClick={() => setWhere(p)}
              className={`shrink-0 px-4 py-2.5 text-[11px] tracking-[0.06em] border transition-colors ${
                where === p ? "bg-charcoal text-white border-charcoal" : "border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black"
              }`}
            >
              {p === "All" ? "All uses" : p}
            </button>
          ))}
          <span className="ml-auto pl-4 shrink-0 text-sm text-brand-grey" aria-live="polite">
            {matches.length} of {collectionsData.length}
          </span>
        </div>
      </div>
      <div className={`${container} py-16 lg:py-20 space-y-20`}>
        {materialFamilies.map((f) => {
          const finishes = finishesInFamily(f.id).filter((c) => ids.has(c.id));
          if (!finishes.length) return null;
          return (
            <section key={f.id} id={f.id} className="scroll-mt-40" aria-labelledby={`h-${f.id}`}>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 border-b border-black/10 pb-6 mb-8">
                <h2 id={`h-${f.id}`} className="md:col-span-5 font-serif font-light text-3xl md:text-4xl text-brand-black">
                  {f.label}
                </h2>
                <p className="md:col-span-7 text-sm md:text-base text-brand-grey leading-relaxed md:text-right md:self-end">{f.blurb}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {finishes.map((c) => (
                  <FinishCard key={c.id} c={c} slot={0} showSummary={false} />
                ))}
              </div>
            </section>
          );
        })}
      </div>
      <MapEnquiryBand
        eyebrow="Not sure which finish?"
        title={<>Send us the room, <span className="italic text-brand-gold">we will shortlist</span></>}
        body="Share a photo, a drawing or a mood board and tell us where the surface is going. We will suggest two or three finishes that suit it and show you them on boards or at the Experience Center."
        whatsappText="Hello Madio Architectural Plasters, please help me shortlist a finish for my project."
      />
    </div>
  );
};

/* --------------------------------------------------------------- detail */

const SECTION = "py-16 lg:py-24";

const FinishDetail: React.FC<{ c: Collection }> = ({ c }) => {
  const family = familyOf(c);
  const system = mapSystems[c.id];
  const builds = system?.buildUps ?? [];
  const shades = mapShades[c.id];
  const specRows = SPEC_PROPS.filter((p) => p.key !== "application" && hasValue(c.specs[p.key]));
  const hasData = specRows.length > 0;
  const related = relatedFinishes(c, 3);
  const faqs = collectionFaqs(c, system);
  const quote = `/contact?source=map&collection=${c.id}`;
  const uses = placements[c.id];

  return (
    <div className="bg-warm-white">
      {/* HEADER */}
      <section className="pt-32 lg:pt-36 pb-14 lg:pb-16">
        <div className={container}>
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-brand-grey mb-8">
            <Link to={MAP_BASE} className="hover:text-brand-black">MAP</Link>
            <ChevronRight size={12} aria-hidden="true" />
            <Link to={`${MAP_BASE}/products`} className="hover:text-brand-black">Finishes</Link>
            {family && (
              <>
                <ChevronRight size={12} aria-hidden="true" />
                <Link to={`${MAP_BASE}/products#${family.id}`} className="hover:text-brand-black">{family.label}</Link>
              </>
            )}
          </nav>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 lg:order-2">
              <FinishImage c={c} slot={0} eager className="aspect-[4/3]" />
              {c.photoPending && (
                <p className="mt-3 text-xs text-brand-grey">
                  A drawn study of the texture, not a photograph. Ask for a board to see the finish itself.
                </p>
              )}
            </div>
            <div className="lg:col-span-5 lg:order-1">
              <p className="text-sm text-brand-grey">{c.tagline}</p>
              <h1 className="font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-brand-black mt-2">{c.name}</h1>
              <p className="mt-6 text-base md:text-[17px] leading-relaxed text-brand-grey">{c.description}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappLink(`Hello Madio Architectural Plasters, I'd like a sample board of ${c.name}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={btnPrimary}
                >
                  <MessageCircle size={14} /> Ask for a sample board
                </a>
                <Link to={quote} className={btnSecondary}>
                  Request a quote <ArrowRight size={14} />
                </Link>
              </div>
            </div>
          </div>
          <div className="mt-12">
            <KeyData
              items={[
                { label: "Use", value: uses ? sentence(uses) : "" },
                { label: "Material", value: c.specs.coverage },
                { label: "Thickness", value: c.specs.thickness },
                { label: "Range", value: [c.shadesCount, c.shadePrefix].filter(hasValue).join(", ") },
                { label: "VOC", value: c.specs.voc },
              ]}
            />
          </div>
        </div>
      </section>

      {/* BUILD-UP */}
      {builds.length > 0 && (
        <section className={`${SECTION} bg-white border-y border-black/10`} aria-labelledby="build-up">
          <div className={container}>
            <div className="max-w-3xl mb-10">
              <h2 id="build-up" className={`${h2Cls} text-brand-black`}>How the system is built</h2>
              <p className={`${bodyCls} mt-4`}>{c.specs.application}</p>
            </div>
            <BuildUpExplorer key={c.id} c={c} builds={builds} />
          </div>
        </section>
      )}

      {/* LOOKS, STEPS, CARE */}
      {(system?.steps || system?.looks || system?.care) && (
        <section className={SECTION}>
          <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
            {system.steps && (
              <div className="lg:col-span-7">
                <h2 className="font-serif font-light text-3xl md:text-4xl text-brand-black">
                  {c.id === "earthcrete" ? "Laying a floor, step by step" : "Application, step by step"}
                </h2>
                <ol className="mt-8 border-t border-black/10">
                  {system.steps.map((s, i) => (
                    <li key={s} className="grid grid-cols-[2.5rem_1fr] gap-4 py-4 border-b border-black/10">
                      <span className="font-serif text-xl text-brand-gold leading-none pt-0.5">{i + 1}</span>
                      <span className="text-[15px] text-brand-black leading-relaxed">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            )}
            <div className={system.steps ? "lg:col-span-5 space-y-12" : "lg:col-span-12 grid md:grid-cols-2 gap-12"}>
              {system.looks && (
                <div>
                  <h2 className="font-serif font-light text-3xl md:text-4xl text-brand-black">
                    {system.looks.length} looks from one system
                  </h2>
                  <dl className="mt-8 border-t border-black/10">
                    {system.looks.map((l) => (
                      <div key={l.name} className="flex justify-between gap-6 py-4 border-b border-black/10 text-[15px]">
                        <dt className="text-brand-black">{l.name}</dt>
                        <dd className="text-brand-grey text-right">{l.how}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
              {system.care && (
                <div>
                  <h2 className="font-serif font-light text-3xl md:text-4xl text-brand-black">Care</h2>
                  <ul className="mt-6 space-y-3 text-[15px] text-brand-grey leading-relaxed">
                    {system.care.map((x) => (
                      <li key={x} className="border-t border-black/10 pt-3">{x}</li>
                    ))}
                  </ul>
                </div>
              )}
              {!system.steps && !c.photoPending && (
                <FinishImage c={c} slot={1} className="aspect-[4/3]" />
              )}
            </div>
          </div>
        </section>
      )}

      {/* SHADES */}
      <section className={`${SECTION} bg-white border-y border-black/10`} aria-labelledby="shades">
        <div className={container}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <div className="max-w-2xl">
              <h2 id="shades" className={`${h2Cls} text-brand-black`}>Shades</h2>
              <p className="mt-4 text-base text-brand-grey leading-relaxed">
                {shades
                  ? `Codes from the ${c.name} card${shadesShown(c.id) < parseInt(c.shadesCount) ? `, ${shadesShown(c.id)} of ${parseInt(c.shadesCount)} shown` : ""}. Screen colours are a guide for shortlisting; choose from the physical card or a sample board.`
                  : hasValue(c.shadesCount)
                    ? `${c.shadesCount}, coded ${c.shadePrefix}. See the physical card at the Experience Center or ask for a sample board.`
                    : "Tinted to order. Send us a reference, a stone, a fabric or a paint code, and we match it on a sample board."}
              </p>
            </div>
            <a
              href={whatsappLink(`Hello Madio Architectural Plasters, please share the ${c.name} shade card.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 text-sm text-brand-black border-b border-brand-gold pb-1 hover:text-brand-gold transition-colors"
            >
              Ask for the {c.name} card
            </a>
          </div>
          {shades && <ShadeCard groups={shades} />}
        </div>
      </section>

      {/* SPECIFICATION */}
      {hasData && (
        <section className={SECTION} aria-labelledby="spec">
          <div className={`${container} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16`}>
            <div className="lg:col-span-5">
              <h2 id="spec" className={`${h2Cls} text-brand-black`}>Technical data</h2>
              <dl className="mt-8 border-t border-black/15">
                {specRows.map((p) => (
                  <div key={p.key} className="py-4 border-b border-black/10">
                    <dt className="text-xs text-brand-grey">{p.name}</dt>
                    <dd className="mt-1 text-[15px] text-brand-black leading-relaxed">{c.specs[p.key]}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-4 text-xs text-brand-grey leading-relaxed">
                If your project needs a figure that is not listed here, ask us and we will confirm it before you specify.
              </p>
            </div>
            <div className="lg:col-span-7">
              <h2 className="font-serif font-light text-3xl md:text-4xl text-brand-black">For your specification</h2>
              <p className="mt-4 mb-6 text-base text-brand-grey leading-relaxed">
                Copy the clause, fill in the brackets, and drop it into your finishes schedule.
              </p>
              <CopyBlock text={specClause(c, builds)} label={`${c.name} clause`} />
            </div>
          </div>
        </section>
      )}

      {/* RELATED */}
      <section className={`${SECTION} bg-white border-t border-black/10`}>
        <div className={container}>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
            <h2 className={`${h2Cls} text-brand-black`}>Compare with</h2>
            <Link to={`${MAP_BASE}/technical-data`} className="inline-flex items-center gap-2 text-sm text-brand-black hover:text-brand-gold transition-colors">
              All {collectionsData.length} finishes in one data table <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map((r) => (
              <FinishCard key={r.id} c={r} slot={0} showSummary={false} />
            ))}
          </div>
        </div>
      </section>

      <FaqSection items={faqs} eyebrow={`${c.name} questions`} title={<>About {c.name}</>} />

      <MapEnquiryBand
        eyebrow={`Specify ${c.name}`}
        title={<>See {c.name} <span className="italic text-brand-gold">in your own light</span></>}
        body={`Ask for a quote or a mock-up board of ${c.name} in your shade, or walk into the Experience Center in Kondapur.`}
        collectionId={c.id}
        whatsappText={`Hello Madio Architectural Plasters, I'd like to know more about ${c.name}.`}
      />
    </div>
  );
};
