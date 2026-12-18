import React, { useEffect } from "react";
import { useSearchParams, useParams, Link, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, Settings } from "lucide-react";
import { collectionsData, type Collection } from "../data/collections";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd } from "../lib/seo";
import { collectionFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { ExperienceCenterBand } from "../components/ExperienceCenterBand";
import { imperialOf } from "../lib/units";

const hasValue = (v: string) => v.trim() !== "" && v.trim().toLowerCase() !== "todo";

const MAP_BASE = "/map";
const collectionPath = (id: string) => `${MAP_BASE}/products/${id}`;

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
  // A placeholder swatch card is not a product photo, so it is not offered
  // to search engines or link previews as one.
  const photo = c.photoPending ? undefined : c.image;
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
        category: "Decorative wall and floor finishes",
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
      itemListElement: collectionsData.map((c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: `${c.name} (${c.tagline})`,
        url: absoluteUrl(collectionPath(c.id)),
      })),
    },
  ],
};

export const Products: React.FC = () => {
  const { collectionId } = useParams<{ collectionId?: string }>();
  const [searchParams] = useSearchParams();
  const legacyId = searchParams.get("collection");

  const activeCollection = collectionsData.find((c) => c.id === collectionId);

  usePageMeta(
    activeCollection
      ? `${activeCollection.name} ${activeCollection.tagline}, Hyderabad | Madio Architectural Plasters`
      : "MAP Collections: Microcement, Venetian Plaster & Facade Finishes | Hyderabad",
    activeCollection
      ? `${activeCollection.name} by Madio Architectural Plasters: ${activeCollection.tagline.toLowerCase()}${hasValue(activeCollection.shadesCount) ? `, ${activeCollection.shadesCount}` : ""}. Specs, coverage, shades and samples at the Kondapur, Hyderabad Experience Center.`
      : `All ${collectionsData.length} MAP finishes in one place: ${collectionsData.map((c) => c.name).join(", ")}. Specs, shades and samples in Hyderabad.`,
    activeCollection ? collectionMeta(activeCollection) : listMeta
  );

  // Scroll to top when the collection changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [collectionId]);

  // Old links used ?collection=<id>; send them to the collection's own page.
  if (!collectionId && legacyId && collectionsData.some((c) => c.id === legacyId)) {
    return <Navigate to={collectionPath(legacyId)} replace />;
  }
  if (collectionId && !activeCollection) {
    return <Navigate to={`${MAP_BASE}/products`} replace />;
  }

  return (
    <>
    <div className="texture-overlay min-h-screen pt-36 pb-24 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {activeCollection ? (
          /* ==========================================
             COLLECTION DETAIL VIEW (SUB-PAGE)
             ========================================== */
          <div className="reveal-on-scroll">
            {/* Back Button */}
            <Link
              to={`${MAP_BASE}/products`}
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#6B6B6B] hover:text-[#121212] transition-colors mb-12"
            >
              <ArrowLeft size={14} />
              <span>Back to All Collections</span>
            </Link>

            {/* Title Block */}
            <div className="max-w-3xl mb-16">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold block mb-4">
                Collection Profile
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] mb-4">
                {activeCollection.name}
              </h1>
              <p className="text-xs uppercase tracking-[0.25em] text-[#C5A059] font-sans font-medium border-b border-[#EBE8E2] pb-6">
                {activeCollection.tagline}{hasValue(activeCollection.shadesCount) ? ` — ${activeCollection.shadesCount}` : ""}
              </p>
            </div>

            {/* Gallery + Tech Specs Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 mb-20 items-start">
              {/* Product Visual */}
              <div className="lg:col-span-6 flex flex-col space-y-6">
                <div className="h-[480px] overflow-hidden">
                  <img
                    src={activeCollection.image}
                    alt={`${activeCollection.name} ${activeCollection.tagline.toLowerCase()} by Madio Architectural Plasters`}
                    className="w-full h-full object-cover shadow-sm hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-[180px] overflow-hidden">
                    <img
                      src={activeCollection.textureImage}
                      alt={`${activeCollection.name} texture closeup`}
                      className="w-full h-full object-cover grayscale brightness-95"
                    />
                  </div>
                  <div className="bg-[#F4F1EA]/60 p-6 flex flex-col justify-between border border-[#EBE8E2]">
                    <span className="text-[10px] tracking-[0.15em] uppercase text-[#6B6B6B] font-medium block">
                      Need custom boards?
                    </span>
                    <p className="text-xs text-[#6B6B6B] font-light mt-1">
                      We courier customized physical mock-up boards to architecture offices nationwide.
                    </p>
                    <Link
                      to={`/contact?source=map&collection=${activeCollection.id}`}
                      className="text-xs font-semibold text-[#C5A059] hover:underline uppercase tracking-wider mt-3 inline-block"
                    >
                      Order Samples &rarr;
                    </Link>
                  </div>
                </div>
              </div>

              {/* Description & Technical Specifications */}
              <div className="lg:col-span-6 space-y-10">
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-4">
                    Overview
                  </h3>
                  <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
                    {activeCollection.description}
                  </p>
                </div>

                {(() => {
                  const s = activeCollection.specs;
                  const rows = [
                    { label: "Application",           value: s.application },
                    { label: "Application Thickness", value: s.thickness },
                    { label: "Compatible Substrate",  value: s.substrate },
                    { label: "Average Coverage",      value: s.coverage },
                    { label: "VOC Rating",            value: s.voc },
                    { label: "Package Sizes",         value: s.packageSizes },
                    { label: "Recommended Tools",     value: s.recommendedTools },
                  ].filter((r) => hasValue(r.value));
                  if (rows.length === 0) return null;
                  return (
                    <div className="border-t border-[#EBE8E2] pt-8">
                      <h3 className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-6 flex items-center space-x-2">
                        <Settings size={14} className="text-[#C5A059]" />
                        <span>Technical Specification</span>
                      </h3>
                      <div className="space-y-4 text-xs">
                        {rows.map((row, i) => (
                          <div
                            key={row.label}
                            className={`grid grid-cols-3 pb-3.5 ${i < rows.length - 1 ? "border-b border-[#EBE8E2]" : ""}`}
                          >
                            <span className="text-[#6B6B6B] font-light">{row.label}</span>
                            <span className="col-span-2 text-[#121212] font-medium pl-4 leading-relaxed">
                              {row.value}
                              {imperialOf(row.value) && (
                                <span className="block text-[10px] text-[#6B6B6B] font-light mt-0.5">{imperialOf(row.value)}</span>
                              )}
                            </span>
                          </div>
                        ))}
                      </div>
                      <p className="mt-4 text-[10px] text-[#6B6B6B] font-light leading-relaxed">
                        Metric values are the specification; imperial figures are conversions for reference.
                      </p>
                    </div>
                  );
                })()}

                <div className="flex flex-col sm:flex-row gap-4 pt-6">
                  {/* Commerce extension point: when e-commerce is enabled, replace this Link
                      with an "Add to Cart" button (onAddToCart handler + activeCollection.price).
                      The price field is already typed on Collection; label/action swap only. */}
                  <Link
                    to={`/contact?source=map&collection=${activeCollection.id}`}
                    className="flex-1 bg-[#121212] text-white text-center py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#C5A059] transition-all duration-300"
                  >
                    Request Quote for {activeCollection.name}
                  </Link>
                  <Link
                    to="/map/colors"
                    className="flex-1 border border-[#121212] text-[#121212] text-center py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#121212] hover:text-white transition-all duration-300"
                  >
                    View Color Swatches
                  </Link>
                </div>
              </div>
            </div>

            {/* Colors Peek Section */}
            {activeCollection.shades.length > 0 && (
            <div className="border-t border-[#EBE8E2] pt-16">
              <div className="mb-10 flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-serif font-light text-[#121212]">
                    Shade Preview
                  </h3>
                  <p className="text-xs text-[#6B6B6B] mt-1 font-light max-w-xl">
                    A first look at the {activeCollection.name} range. On-screen colours are indicative only; final shades are
                    chosen from physical samples at the Experience Center or on a sample board sent to you.
                  </p>
                </div>
                <Link
                  to="/map/colors"
                  className="text-xs uppercase tracking-[0.15em] font-sans text-[#C5A059] hover:underline font-medium"
                >
                  View Full Library &rarr;
                </Link>
              </div>

              {/* Swatch grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-6">
                {activeCollection.shades.slice(0, 12).map((shade) => (
                  <div
                    key={shade.code}
                    className="bg-white p-3 border border-[#EBE8E2] flex flex-col space-y-3 shadow-sm"
                  >
                    <div
                      className="h-28 w-full border border-black/5"
                      style={{ backgroundColor: shade.hex }}
                    />
                    <div>
                      <span className="text-[10px] uppercase tracking-wider font-mono text-[#C5A059] block">
                        {shade.code}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            )}

            {/* Related finishes: internal links across the MAP range */}
            <div className="border-t border-[#EBE8E2] pt-16 mt-16">
              <h3 className="text-xl font-serif font-light text-[#121212] mb-8">Other Madio Architectural Plasters finishes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {(() => {
                  const i = collectionsData.findIndex((c) => c.id === activeCollection.id);
                  return [1, 2, 3].map((k) => collectionsData[(i + k) % collectionsData.length]);
                })().map((c) => (
                  <Link
                    key={c.id}
                    to={collectionPath(c.id)}
                    className="bg-white border border-[#EBE8E2] group hover:border-[#C5A059]/40 transition-all duration-300 flex"
                  >
                    <img src={c.image} alt="" loading="lazy" className="w-24 h-24 object-cover shrink-0" />
                    <span className="p-4 flex flex-col justify-center">
                      <span className="text-sm font-serif text-[#121212] group-hover:text-[#C5A059] transition-colors">{c.name}</span>
                      <span className="text-[10px] uppercase tracking-[0.15em] text-[#6B6B6B] mt-1">{c.tagline}</span>
                    </span>
                  </Link>
                ))}
              </div>
              <p className="mt-8 text-xs text-[#6B6B6B] font-light">
                Planning the openings too?{" "}
                <Link to="/doors-windows/systems" className="text-[#C5A059] hover:underline">
                  See Madio Doors &amp; Windows aluminium systems
                </Link>
                .
              </p>
            </div>
          </div>
        ) : (
          /* ==========================================
             COLLECTIONS GRID VIEW (MAIN PRODUCTS LIST)
             ========================================== */
          <div className="reveal-on-scroll">
            {/* Header Text */}
            <div className="max-w-3xl mb-16">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold block mb-4">
                Architectural Plasters
              </span>
              <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] mb-6 leading-tight">
                The MAP <span className="italic font-normal text-[#C5A059]">Collections</span>
              </h1>
              <p className="text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
                Every finish we make, from calm concrete-like microcement to glowing Venetian plaster, weathered facades and soft metallics. Open one to see where it works best, then ask us for a sample board to see it in your own light.
              </p>
            </div>

            {/* Grid of 10 Collections */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {collectionsData.map((col) => (
                <div
                  key={col.id}
                  className="bg-white border border-[#EBE8E2] hover:border-[#C5A059]/60 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between group"
                >
                  <div>
                    {/* Collection Image */}
                    <div className="h-60 overflow-hidden relative">
                      <img
                        src={col.image}
                        alt={`${col.name} ${col.tagline.toLowerCase()}`}
                        loading="lazy"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      {hasValue(col.shadesCount) && (
                        <div className="absolute bottom-3 right-3 bg-[#121212]/95 text-white text-[9px] tracking-widest uppercase font-sans px-3 py-1 font-light">
                          {col.shadesCount}
                        </div>
                      )}
                    </div>

                    {/* Collection Info */}
                    <div className="p-8">
                      <span className="text-[9px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-semibold mb-2 block">
                        {col.tagline}
                      </span>
                      <h2 className="text-2xl font-serif font-light text-[#121212] mb-3 group-hover:text-[#C5A059] transition-colors duration-300">
                        <Link to={collectionPath(col.id)}>{col.name}</Link>
                      </h2>
                      <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                        {col.description.slice(0, 130)}...
                      </p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="px-8 pb-8 pt-0 flex items-center justify-between border-t border-[#F4F1EA] mt-2">
                    <span className="text-[10px] font-mono text-[#6B6B6B] tracking-wider">
                      {col.shadePrefix}
                    </span>
                    <Link
                      to={collectionPath(col.id)}
                      aria-label={`${col.name} details`}
                      className="inline-flex items-center space-x-1.5 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] hover:text-[#C5A059] transition-colors group/btn"
                    >
                      <span>Details</span>
                      <ArrowRight size={12} className="group-hover/btn:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
    {activeCollection && (
      <FaqSection
        items={collectionFaqs(activeCollection)}
        eyebrow={`${activeCollection.name} questions`}
        title={<>About <span className="italic text-[#C5A059]">{activeCollection.name}</span>.</>}
      />
    )}
    {activeCollection && (
      <ExperienceCenterBand
        product={activeCollection.name}
        brand="Madio Architectural Plasters"
        eyebrow="See and touch the finish"
      />
    )}
    </>
  );
};
