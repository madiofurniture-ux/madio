import React, { useState } from "react";
import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, MessageCircle, Phone } from "lucide-react";
import { getProductById, isFurnitureCategoryId } from "../data/furniture";
import type { FurnitureProduct } from "../data/furniture";
import { furnitureDescription } from "../data/furnitureDescriptions";
import { PHONES, whatsappLink } from "../data/business";
import { usePageMeta } from "../hooks/usePageMeta";
import { cld, responsiveImg } from "../lib/image";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";
import { Breadcrumbs } from "../components/furniture/Breadcrumbs";
import { ProductTile } from "../components/furniture/ProductTile";
import { PhotoPlaceholder } from "../components/furniture/PhotoPlaceholder";
import { FurnitureEnquiry } from "../components/furniture/FurnitureEnquiry";
import {
  FURNITURE_HOME,
  categoryPath,
  cleanSpecText,
  getCategory,
  hasName,
  productPath,
  productTitle,
  specRows,
  visibleProducts,
  withPhoto,
} from "../components/furniture/catalog";

const RELATED_COUNT = 4;

/** The written description for a product, or "" where there isn't one yet. */
const descriptionOf = (p: FurnitureProduct) => p.description?.trim() || furnitureDescription(p.sku);

/** Search snippet: as many whole sentences as fit, then the name, code and place. */
function searchDescription(p: FurnitureProduct, text: string): string {
  const tail = `${hasName(p) ? `${p.name} (${p.sku})` : productTitle(p)}, Madio Furniture, Hyderabad.`;
  const [first, ...rest] = text.replace(/\.$/, "").split(". ").map((t) => `${t}.`);
  let out = first;
  for (const sentence of rest) {
    if (`${out} ${sentence} ${tail}`.length > 165) break;
    out = `${out} ${sentence}`;
  }
  return `${out} ${tail}`;
}

function metaFor(p: FurnitureProduct) {
  const cat = getCategory(p.category);
  const title = productTitle(p);
  const path = productPath(p);
  const image = cld(p.images[0], 1200);
  const material = p.specs.material ? cleanSpecText(p.specs.material) : "";
  const dimensions = p.specs.dimensions ? cleanSpecText(p.specs.dimensions) : "";
  const written = descriptionOf(p);
  const description = written
    ? searchDescription(p, written)
    : `${title}${hasName(p) ? ` (code ${p.sku})` : ""} from Madio Furniture, Hyderabad.${material ? ` Material: ${material}.` : ""}${
      dimensions ? ` Size: ${dimensions}.` : ""
    } See it at the Experience Center in Kondapur or enquire for options and a quotation.`;
  return {
    title: `${hasName(p) ? `${p.name} ${p.sku}` : title} | Madio Furniture`,
    description,
    options: {
      image,
      jsonLd: [
        {
          "@context": "https://schema.org",
          "@type": "Product",
          name: title,
          sku: p.sku,
          mpn: p.sku,
          url: absoluteUrl(path),
          ...(image ? { image: absoluteUrl(image) } : {}),
          description: written || description,
          ...(material ? { material } : {}),
          ...(cat ? { category: cat.name } : {}),
          brand: { "@type": "Brand", name: "Madio Furniture" },
        },
        breadcrumbJsonLd([
          { name: "MADIO", path: "/" },
          { name: "Madio Furniture", path: FURNITURE_HOME },
          ...(cat ? [{ name: cat.name, path: categoryPath(cat.id) }] : []),
          { name: title, path },
        ]),
      ],
    },
  };
}

export const FurnitureProductDetail: React.FC = () => {
  const { category, productId } = useParams<{ category: string; productId: string }>();
  const product = productId ? getProductById(productId) : undefined;
  const valid = !!category && isFurnitureCategoryId(category) && !!product && product.category === category;
  const meta = valid && product ? metaFor(product) : null;

  usePageMeta(
    meta?.title ?? "Madio Furniture",
    meta?.description ?? "Madio Furniture: design-led furniture for residential and hospitality interiors.",
    meta?.options,
  );

  const [active, setActive] = useState<{ id?: string; i: number }>({ id: productId, i: 0 });

  if (!category || !isFurnitureCategoryId(category)) return <Navigate to={FURNITURE_HOME} replace />;
  if (!product || product.category !== category) return <Navigate to={categoryPath(category)} replace />;

  const cat = getCategory(category);
  const title = productTitle(product);
  const rows = specRows(product);
  const description = descriptionOf(product);
  const url = absoluteUrl(productPath(product));
  const activeIndex = active.id === product.id ? Math.min(active.i, Math.max(0, product.images.length - 1)) : 0;
  const mainImg = product.images[activeIndex];

  // Neighbours in the category, in the same order the category grid uses.
  const siblings = cat ? visibleProducts(cat) : [];
  const idx = siblings.findIndex((p) => p.id === product.id);
  const prev = idx > 0 ? siblings[idx - 1] : null;
  const next = idx >= 0 && idx < siblings.length - 1 ? siblings[idx + 1] : null;
  const photographedSiblings = withPhoto(siblings).filter((p) => p.id !== product.id);
  const start = Math.max(0, photographedSiblings.findIndex((p) => siblings.indexOf(p) > idx));
  const related = [...photographedSiblings.slice(start), ...photographedSiblings.slice(0, start)].slice(0, RELATED_COUNT);

  const pieceLabel = hasName(product) ? `${product.name} (${product.sku})` : title;

  return (
    <div className="bg-warm-white">
      <section className="pt-28 lg:pt-32 pb-16 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Breadcrumbs
            items={[
              { name: "MADIO", to: "/" },
              { name: "Furniture", to: FURNITURE_HOME },
              ...(cat ? [{ name: cat.name, to: categoryPath(cat.id) }] : []),
              { name: product.sku },
            ]}
          />

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Gallery */}
            <div className="lg:col-span-7">
              <div className="relative aspect-square md:aspect-[5/4] overflow-hidden bg-[#F6F3EC] border border-black/10">
                {mainImg ? (
                  <img
                    {...responsiveImg(mainImg, "(min-width: 1024px) 55vw, 100vw", 1200)}
                    alt={`${title} by Madio Furniture`}
                    fetchPriority="high"
                    decoding="async"
                    className="absolute inset-0 h-full w-full object-contain p-6 md:p-12 mix-blend-multiply"
                  />
                ) : (
                  <PhotoPlaceholder code={product.sku} />
                )}
              </div>
              {product.images.length > 1 && (
                <ul className="mt-3 grid grid-cols-5 gap-3" aria-label="More photos">
                  {product.images.map((img, i) => (
                    <li key={img}>
                      <button
                        type="button"
                        onClick={() => setActive({ id: product.id, i })}
                        aria-label={`Show photo ${i + 1} of ${product.images.length}`}
                        aria-pressed={i === activeIndex}
                        className={`relative block w-full aspect-square overflow-hidden bg-[#F6F3EC] border ${
                          i === activeIndex ? "border-brand-black" : "border-black/10 hover:border-brand-gold"
                        }`}
                      >
                        <img
                          {...responsiveImg(img, "120px", 200)}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 h-full w-full object-contain p-2 mix-blend-multiply"
                        />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
              {mainImg && (
                <a
                  href={cld(mainImg, 2000)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-grey hover:text-brand-gold transition-colors"
                >
                  Open full-size photo <ArrowUpRight size={12} aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Details */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 self-start">
              {cat && (
                <Link
                  to={categoryPath(cat.id)}
                  className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium hover:text-brand-black transition-colors"
                >
                  {cat.name}
                </Link>
              )}
              <h1 className="mt-4 font-serif font-light text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-brand-black">
                {hasName(product) ? product.name : title}
              </h1>
              <p className="mt-4 text-[11px] uppercase tracking-[0.2em] text-brand-grey">
                Reference code <span className="ml-2 font-mono text-sm normal-case tracking-wider text-brand-black">{product.sku}</span>
              </p>
              {description && (
                <p className="mt-6 text-base md:text-lg leading-relaxed text-brand-grey">{description}</p>
              )}

              {rows.length > 0 ? (
                <div className="mt-10">
                  <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-black font-medium">Specification</h2>
                  <dl className="mt-4 border-t border-black/10">
                    {rows.map((r) => (
                      <div key={r.label} className="grid grid-cols-5 gap-4 border-b border-black/10 py-4 text-sm">
                        <dt className="col-span-2 text-brand-grey">{r.label}</dt>
                        <dd className="col-span-3 text-brand-black leading-relaxed">{r.value}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : (
                <p className="mt-10 border-l-2 border-brand-gold pl-5 text-sm leading-relaxed text-brand-grey">
                  Sizes, materials and finish options for this piece are shared on request. Quote the code {product.sku}{" "}
                  and the team will send the details.
                </p>
              )}

              {product.variants && product.variants.length > 0 && (
                <div className="mt-8">
                  <h2 className="text-[11px] uppercase tracking-[0.3em] text-brand-black font-medium">Available options</h2>
                  <ul className="mt-4 flex flex-wrap gap-2">
                    {product.variants.map((v) => (
                      <li key={v.name} className="border border-black/15 bg-white px-3 py-1.5 text-[11px] uppercase tracking-[0.15em] text-brand-black">
                        {v.name}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href="#enquire"
                  className="sm:col-span-2 inline-flex items-center justify-center gap-3 bg-charcoal text-white px-7 py-4 text-[11px] uppercase tracking-[0.2em] hover:bg-brand-gold hover:text-charcoal transition-colors duration-300"
                >
                  Enquire about this piece <ArrowRight size={13} aria-hidden="true" />
                </a>
                <a
                  href={whatsappLink(`Hello Madio Furniture, I'd like details on ${pieceLabel}: ${url}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-brand-black/70 px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  <MessageCircle size={14} aria-hidden="true" /> WhatsApp
                </a>
                <Link
                  to="/visit"
                  className="inline-flex items-center justify-center gap-2 border border-brand-black/70 px-5 py-4 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:border-brand-gold hover:text-brand-gold transition-colors"
                >
                  <MapPin size={14} aria-hidden="true" /> See it in person
                </Link>
              </div>
              <p className="mt-6 flex items-center gap-2 text-sm text-brand-grey">
                <Phone size={14} aria-hidden="true" className="text-brand-gold" />
                Or call{" "}
                <a href={`tel:${PHONES[0].tel}`} className="text-brand-black hover:text-brand-gold">
                  {PHONES[0].label}
                </a>{" "}
                and quote {product.sku}.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Prev / next within the category */}
      {(prev || next) && (
        <nav aria-label="More in this category" className="border-y border-black/10 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex items-center justify-between gap-6">
            {prev ? (
              <Link to={productPath(prev)} className="group flex items-center gap-3 text-brand-grey hover:text-brand-black transition-colors">
                <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.2em]">Previous</span>
                  <span className="font-mono text-sm text-brand-black">{prev.sku}</span>
                </span>
              </Link>
            ) : (
              <span />
            )}
            {cat && (
              <Link
                to={categoryPath(cat.id)}
                className="hidden sm:inline text-[11px] uppercase tracking-[0.2em] text-brand-grey hover:text-brand-gold transition-colors"
              >
                All {cat.name.toLowerCase()}
              </Link>
            )}
            {next ? (
              <Link to={productPath(next)} className="group flex items-center gap-3 text-right text-brand-grey hover:text-brand-black transition-colors">
                <span>
                  <span className="block text-[11px] uppercase tracking-[0.2em]">Next</span>
                  <span className="font-mono text-sm text-brand-black">{next.sku}</span>
                </span>
                <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
              </Link>
            ) : (
              <span />
            )}
          </div>
        </nav>
      )}

      {/* Related */}
      {related.length > 0 && cat && (
        <section className="py-20 lg:py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="flex items-end justify-between gap-6 mb-10">
              <h2 className="font-serif font-light text-4xl md:text-5xl text-brand-black">
                More <span className="italic text-brand-gold">{cat.name.toLowerCase()}</span>
              </h2>
              <Link
                to={categoryPath(cat.id)}
                className="hidden md:inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-brand-black hover:text-brand-gold transition-colors"
              >
                View all <ArrowRight size={13} aria-hidden="true" />
              </Link>
            </div>
            <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5">
              {related.map((p) => (
                <li key={p.id}>
                  <ProductTile product={p} sizes="(min-width: 1024px) 22vw, 46vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <FurnitureEnquiry
        key={product.id}
        piece={pieceLabel}
        category={cat?.name}
        source="furniture-product"
        title={
          <>
            Ask about <span className="italic text-brand-gold">{product.sku}.</span>
          </>
        }
        intro="The piece is already filled in. Add how to reach you and anything about your space, and the Madio Furniture team will reply with details, options and a quotation."
      />
    </div>
  );
};
