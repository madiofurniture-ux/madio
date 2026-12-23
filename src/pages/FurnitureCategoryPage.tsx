import React, { useMemo, useState } from "react";
import { Link, Navigate, useParams, useSearchParams } from "react-router-dom";
import { ArrowRight, MessageCircle } from "lucide-react";
import { furnitureCategories, isFurnitureCategoryId } from "../data/furniture";
import { whatsappLink } from "../data/business";
import { usePageMeta } from "../hooks/usePageMeta";
import { cld } from "../lib/image";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { Breadcrumbs } from "../components/furniture/Breadcrumbs";
import { ProductTile } from "../components/furniture/ProductTile";
import { FurnitureEnquiry } from "../components/furniture/FurnitureEnquiry";
import {
  FURNITURE_HOME,
  categoryPath,
  familiesIn,
  familiesOf,
  formatCount,
  getCategory,
  productPath,
  productTitle,
  typesIn,
  visibleProducts,
  withPhoto,
} from "../components/furniture/catalog";

const PAGE_SIZE = 24;

type SortKey = "newest" | "code";

const chipClass = (active: boolean) =>
  `shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors duration-300 ${
    active
      ? "bg-charcoal border-charcoal text-white"
      : "border-black/15 text-brand-black hover:border-brand-gold hover:text-brand-gold"
  }`;

export const FurnitureCategoryPage: React.FC = () => {
  const { category } = useParams<{ category: string }>();
  const meta = category && isFurnitureCategoryId(category) ? getCategory(category) : undefined;
  const products = useMemo(() => (meta ? visibleProducts(meta) : []), [meta]);
  const photographed = useMemo(() => withPhoto(products), [products]);

  usePageMeta(
    meta ? `${meta.name} in Hyderabad | Madio Furniture` : "Madio Furniture",
    meta
      ? `${meta.description ? meta.description.replace(/\.$/, "") + ". " : ""}Browse ${
          products.length > 0 ? `${formatCount(products.length)} of ` : ""
        }${meta.name.toLowerCase()} by reference code from Madio Furniture, then see them at the Experience Center in Kondapur, Hyderabad, open daily 10 AM to 8 PM.`
      : "Madio Furniture: design-led furniture for residential and hospitality interiors.",
    meta
      ? {
          image: cld(photographed[0]?.images[0], 1200),
          jsonLd: [
            breadcrumbJsonLd([
              { name: "MADIO", path: "/" },
              { name: "Madio Furniture", path: FURNITURE_HOME },
              { name: meta.name, path: categoryPath(meta.id) },
            ]),
            {
              "@context": "https://schema.org",
              "@type": "ItemList",
              name: `${meta.name} by Madio Furniture`,
              numberOfItems: photographed.length,
              itemListElement: photographed.map((p, i) => ({
                "@type": "ListItem",
                position: i + 1,
                name: productTitle(p),
                url: absoluteUrl(productPath(p)),
              })),
            },
          ],
        }
      : undefined,
  );

  const [params, setParams] = useSearchParams();
  // "Show more" count, reset whenever the category changes (the page stays
  // mounted when moving between categories).
  const [more, setMore] = useState<{ cat?: string; n: number }>({ cat: category, n: PAGE_SIZE });
  const shown = more.cat === category ? more.n : PAGE_SIZE;
  const setShown = (n: number) => setMore({ cat: category, n });

  const families = useMemo(() => familiesIn(products), [products]);
  const types = useMemo(() => typesIn(products), [products]);

  const material = families.some((f) => f.family.key === params.get("material")) ? params.get("material") : null;
  const type = types.some((t) => t.name === params.get("type")) ? params.get("type") : null;
  const sort: SortKey = params.get("sort") === "code" ? "code" : "newest";

  const filtered = useMemo(() => {
    let list = products;
    if (material) list = list.filter((p) => familiesOf(p).includes(material));
    if (type) list = list.filter((p) => p.name.trim() === type);
    if (sort === "code") list = list.slice().sort((a, b) => a.sku.localeCompare(b.sku, "en", { numeric: true }));
    return list;
  }, [products, material, type, sort]);

  if (!meta) return <Navigate to={FURNITURE_HOME} replace />;

  const update = (key: string, value: string | null) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true, preventScrollReset: true });
    setShown(PAGE_SIZE);
  };

  const showFilters = families.length > 1 || types.length > 1;
  const otherCategories = furnitureCategories.filter((c) => c.id !== meta.id && withPhoto(visibleProducts(c)).length > 0);

  return (
    <div className="bg-warm-white">
      {/* ── Header ── */}
      <section className="bg-warm-white pt-28 lg:pt-32 pb-10 border-b border-black/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Breadcrumbs items={[{ name: "MADIO", to: "/" }, { name: "Furniture", to: FURNITURE_HOME }, { name: meta.name }]} />
          <div className="mt-10 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-8">
            <div className="max-w-3xl">
              <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Madio Furniture</p>
              <h1 className="mt-5 font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05] text-brand-black">
                {meta.name}
              </h1>
              {meta.description && (
                <p className="mt-6 text-base md:text-lg leading-relaxed text-brand-grey max-w-xl">{meta.description}</p>
              )}
            </div>
            {products.length > 0 && (
              <div className="flex items-center gap-6">
                <p className="font-serif text-2xl font-light text-brand-black whitespace-nowrap">{formatCount(products.length)}</p>
                <a
                  href="#enquire"
                  className="inline-flex items-center gap-3 bg-charcoal text-white px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-charcoal transition-colors duration-300"
                >
                  Enquire <ArrowRight size={13} aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Category switcher */}
          <nav aria-label="Furniture categories" className="mt-10 -mx-6 px-6 lg:mx-0 lg:px-0 overflow-x-auto">
            <ul className="flex gap-2 pb-1 min-w-max">
              {furnitureCategories
                .filter((c) => c.id === meta.id || withPhoto(visibleProducts(c)).length > 0)
                .map((c) => (
                  <li key={c.id}>
                    <Link
                      to={categoryPath(c.id)}
                      aria-current={c.id === meta.id ? "page" : undefined}
                      className={chipClass(c.id === meta.id)}
                    >
                      {c.name}
                    </Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </section>

      {/* ── Grid ── */}
      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {products.length === 0 ? (
            <div className="py-24 text-center max-w-lg mx-auto">
              <span className="block w-10 h-px bg-brand-gold mx-auto mb-8" aria-hidden="true" />
              <h2 className="font-serif font-light text-4xl text-brand-black">Photos coming soon.</h2>
              <p className="mt-5 text-base leading-relaxed text-brand-grey">
                The {meta.name.toLowerCase()} collection is being photographed. Ask the team on WhatsApp or visit the
                Experience Center in Kondapur to see what is available now.
              </p>
              <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href={whatsappLink(`Hello Madio Furniture, I'd like to know about your ${meta.name.toLowerCase()}.`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-charcoal text-white px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-charcoal transition-colors"
                >
                  <MessageCircle size={14} aria-hidden="true" /> Ask on WhatsApp
                </a>
                <Link
                  to="/visit"
                  className="inline-flex items-center justify-center border border-brand-black/70 px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  Book a visit
                </Link>
              </div>
            </div>
          ) : (
            <>
              {/* Toolbar */}
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 mb-8">
                {showFilters ? (
                  <div className="flex flex-col gap-3 min-w-0">
                    {families.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0" role="group" aria-label="Filter by material">
                        <span className="shrink-0 mr-2 text-[11px] uppercase tracking-[0.2em] text-brand-grey">Material</span>
                        <button type="button" className={chipClass(!material)} onClick={() => update("material", null)} aria-pressed={!material}>
                          All
                        </button>
                        {families.map(({ family, count }) => (
                          <button
                            key={family.key}
                            type="button"
                            className={chipClass(material === family.key)}
                            aria-pressed={material === family.key}
                            onClick={() => update("material", material === family.key ? null : family.key)}
                          >
                            {family.label} <span className="opacity-60">{count}</span>
                          </button>
                        ))}
                      </div>
                    )}
                    {types.length > 1 && (
                      <div className="flex items-center gap-2 overflow-x-auto -mx-6 px-6 lg:mx-0 lg:px-0" role="group" aria-label="Filter by type">
                        <span className="shrink-0 mr-2 text-[11px] uppercase tracking-[0.2em] text-brand-grey">Type</span>
                        <button type="button" className={chipClass(!type)} onClick={() => update("type", null)} aria-pressed={!type}>
                          All
                        </button>
                        {types.map((t) => (
                          <button
                            key={t.name}
                            type="button"
                            className={chipClass(type === t.name)}
                            aria-pressed={type === t.name}
                            onClick={() => update("type", type === t.name ? null : t.name)}
                          >
                            {t.name} <span className="opacity-60">{t.count}</span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-sm text-brand-grey">Every piece is listed with its reference code. Quote the code when you enquire.</p>
                )}
                <label className="flex items-center gap-3 shrink-0 text-[11px] uppercase tracking-[0.2em] text-brand-grey">
                  Sort
                  <select
                    value={sort}
                    onChange={(e) => update("sort", e.target.value === "code" ? "code" : null)}
                    className="border border-black/15 bg-white px-3 py-2 text-[11px] uppercase tracking-[0.15em] text-brand-black focus:outline-none focus:border-brand-gold"
                  >
                    <option value="newest">Newest first</option>
                    <option value="code">Reference code</option>
                  </select>
                </label>
              </div>

              <p className="sr-only" aria-live="polite">
                {formatCount(filtered.length)} shown
              </p>

              {filtered.length === 0 ? (
                <div className="py-20 text-center">
                  <p className="font-serif text-3xl font-light text-brand-black">No pieces match these filters.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setParams(new URLSearchParams(), { replace: true, preventScrollReset: true });
                      setShown(PAGE_SIZE);
                    }}
                    className="mt-6 text-[11px] uppercase tracking-[0.2em] text-brand-gold underline underline-offset-4"
                  >
                    Clear filters
                  </button>
                </div>
              ) : (
                <>
                  <ul className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-5">
                    {filtered.slice(0, shown).map((p, i) => (
                      <li key={p.id}>
                        <ProductTile product={p} eager={i < 4} />
                      </li>
                    ))}
                  </ul>
                  {filtered.length > shown && (
                    <div className="mt-12 flex flex-col items-center gap-4">
                      <p className="text-[11px] uppercase tracking-[0.2em] text-brand-grey">
                        Showing {shown} of {filtered.length}
                      </p>
                      <button
                        type="button"
                        onClick={() => setShown(shown + PAGE_SIZE)}
                        className="border border-brand-black/70 px-7 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
                      >
                        Show more
                      </button>
                    </div>
                  )}
                </>
              )}
            </>
          )}
        </div>
      </section>

      <FurnitureEnquiry
        key={meta.id}
        source={`furniture-${meta.id}`}
        category={meta.name}
        title={
          <>
            Like something in <span className="italic text-brand-gold">{meta.name.toLowerCase()}?</span>
          </>
        }
        intro="Note the reference codes of the pieces you like and send them with your enquiry. The team will reply with details, options and a quotation, or set a time for you to see them at the Experience Center."
      />

      {/* ── Other categories ── */}
      {otherCategories.length > 0 && (
        <section className="bg-white border-t border-black/10 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Keep browsing</p>
            <ul className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-px bg-black/10 border border-black/10">
              {otherCategories.map((c) => (
                <li key={c.id} className="bg-white">
                  <Link
                    to={categoryPath(c.id)}
                    className="group flex items-center justify-between gap-3 px-5 py-5 font-serif text-xl font-light text-brand-black hover:text-brand-gold transition-colors"
                  >
                    <span>{c.name}</span>
                    <ArrowRight size={13} aria-hidden="true" className="shrink-0 text-brand-gold transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
};
