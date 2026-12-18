import React from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowLeft, ArrowRight, MessageCircle, MapPin } from "lucide-react";
import { whatsappLink } from "../data/business";
import {
  furnitureCategories,
  getProductsByCategory,
  getProductById,
  isFurnitureCategoryId,
} from "../data/furniture";
import type { FurnitureProduct, FurnitureProductSpec } from "../data/furniture";
import { usePageMeta } from "../hooks/usePageMeta";
import { responsiveImg, cld } from "../lib/image";
import { absoluteUrl, breadcrumbJsonLd } from "../lib/seo";

const FURNITURE_ACCENT = "#C5A059";

// Guard: hides empty / placeholder spec fields in the UI
const hasValue = (v: string | undefined): v is string =>
  !!v && v.trim() !== "" && v.trim().toLowerCase() !== "todo";

const SPEC_LABELS: Partial<Record<keyof FurnitureProductSpec, string>> = {
  construction:   "Construction",
  material:       "Material",
  dimensions:     "Dimensions",
  finish:         "Finish",
  upholstery:     "Upholstery",
  seatingHeight:  "Seating Height",
  tableTop:       "Table Top",
  warranty:       "Warranty",
};

// Most catalogue products don't have names yet (name === SKU), so add the
// category for a title that means something in search results.
function productTitle(product: FurnitureProduct): string {
  if (product.name !== product.sku) return product.name;
  const cat = furnitureCategories.find((c) => c.id === product.category);
  return cat ? `${cat.name} ${product.sku}` : product.sku;
}

// Share image + structured data (Product, BreadcrumbList) for a product page.
function productMeta(product: FurnitureProduct) {
  const categoryMeta = furnitureCategories.find((c) => c.id === product.category);
  const path = `/furniture/${product.category}/${product.id}`;
  const image = cld(product.images[0], 1200);
  return {
    image,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Product",
        name: product.name,
        sku: product.sku,
        url: absoluteUrl(path),
        ...(image ? { image: absoluteUrl(image) } : {}),
        ...(product.description ? { description: product.description } : {}),
        ...(categoryMeta ? { category: categoryMeta.name } : {}),
        brand: { "@type": "Brand", name: "Madio Furniture" },
      },
      breadcrumbJsonLd([
        { name: "Madio Furniture", path: "/" },
        ...(categoryMeta ? [{ name: categoryMeta.name, path: `/furniture/${categoryMeta.id}` }] : []),
        { name: product.name, path },
      ]),
    ],
  };
}

export const FurnitureProductDetail: React.FC = () => {
  const { category, productId } = useParams<{ category: string; productId: string }>();
  const previewProduct = productId ? getProductById(productId) : undefined;

  usePageMeta(
    previewProduct ? `${productTitle(previewProduct)} | Madio Furniture` : "Madio Furniture",
    previewProduct?.description ||
      (previewProduct
        ? `${productTitle(previewProduct)} from Madio Furniture, Hyderabad — design-led furniture for residential and hospitality interiors. Enquire for sizes, finishes and pricing.`
        : "Madio Furniture — design-led furniture for residential and hospitality interiors."),
    previewProduct ? productMeta(previewProduct) : undefined
  );

  // Validate route params
  if (!category || !isFurnitureCategoryId(category)) {
    return <Navigate to="/" replace />;
  }
  const product = productId ? getProductById(productId) : undefined;
  if (!product || product.category !== category) {
    return <Navigate to={`/furniture/${category}`} replace />;
  }

  const categoryMeta = furnitureCategories.find((c) => c.id === category);

  // Only render spec rows where real data exists
  const specRows = (
    Object.entries(product.specs) as [keyof FurnitureProductSpec, string | undefined][]
  )
    .filter(([, v]) => hasValue(v))
    .map(([key, value]) => ({ label: SPEC_LABELS[key] ?? key, value: value as string }));

  // Adjacent products for prev/next navigation
  const siblings = getProductsByCategory(category);
  const currentIdx = siblings.findIndex((p) => p.id === product.id);
  const prevProduct = currentIdx > 0 ? siblings[currentIdx - 1] : null;
  const nextProduct = currentIdx < siblings.length - 1 ? siblings[currentIdx + 1] : null;

  return (
    <div className="bg-[#F4F1EA]">

      {/* ── Product header banner ── */}
      <section className="relative bg-[#F4F1EA] pt-32 pb-16 px-6 md:px-12 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 50%)",
            backgroundSize: "20px 20px",
          }}
        />
        <div className="relative z-10 max-w-7xl mx-auto">
          <Link
            to={`/furniture/${category}`}
            className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans text-[#6B6B6B] hover:text-[#121212] transition-colors mb-10"
          >
            <ArrowLeft size={13} />
            <span>{categoryMeta?.name ?? "Back"}</span>
          </Link>

          <div className="max-w-3xl">
            <span
              className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4"
              style={{ color: FURNITURE_ACCENT }}
            >
              {categoryMeta?.name ?? "Madio Furniture"}
            </span>
            {/* Product name — currently the SKU code until client provides real names */}
            <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] leading-tight mb-2">
              {product.name}
            </h1>
            {product.subcategory && (
              <span className="text-xs text-[#6B6B6B] font-sans font-light uppercase tracking-widest">
                {product.subcategory}
              </span>
            )}
          </div>
        </div>
      </section>

      {/* ── Main content grid ── */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">

        {/* Left: image placeholder + description */}
        <div className="lg:col-span-6 space-y-6">

          {/* Primary image — real photo when available, placeholder otherwise */}
          <div
            className="relative h-[420px] flex flex-col items-center justify-center overflow-hidden"
            style={{ backgroundColor: "#EBE8E2" }}
          >
            {product.images[0] ? (
              <img
                {...responsiveImg(product.images[0], "(min-width: 1024px) 50vw, 100vw", 1000)}
                alt={product.name}
                className="w-full h-full object-contain"
                loading="lazy"
              />
            ) : (
              <>
                {/* TODO: client to provide licensed furniture photography */}
                <div
                  className="absolute inset-0 opacity-[0.05]"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(45deg, #C5A059 0, #C5A059 1px, transparent 0, transparent 50%)",
                    backgroundSize: "18px 18px",
                  }}
                />
                <div className="relative z-10 text-center px-8">
                  <div
                    className="w-10 h-[2px] mb-6 mx-auto"
                    style={{ backgroundColor: FURNITURE_ACCENT }}
                  />
                  <p className="text-[9px] uppercase tracking-[0.25em] font-sans text-[#6B6B6B]">
                    Photography coming soon
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Description — empty until client provides product copy */}
          {hasValue(product.description) && (
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-3">
                Overview
              </h2>
              <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
                {product.description}
              </p>
            </div>
          )}

        </div>

        {/* Right: SKU, specs, CTA */}
        <div className="lg:col-span-6 space-y-10">

          {/* SKU / Reference */}
          <div className="border-b border-[#EBE8E2] pb-6">
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B6B6B] font-sans block mb-1">
              Reference
            </span>
            <span className="font-mono text-xl text-[#121212] tracking-wider">
              {product.sku}
            </span>
          </div>

          {/* Technical specs — only fields with real data from the PDF */}
          {specRows.length > 0 ? (
            <div>
              <h2 className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-6 flex items-center space-x-2">
                <div className="w-4 h-[2px]" style={{ backgroundColor: FURNITURE_ACCENT }} />
                <span>Specification</span>
              </h2>
              <div className="space-y-0 text-xs border-t border-[#EBE8E2]">
                {specRows.map((row, i) => (
                  <div
                    key={row.label}
                    className={`grid grid-cols-5 py-3.5 ${
                      i < specRows.length - 1 ? "border-b border-[#EBE8E2]" : ""
                    }`}
                  >
                    <span className="col-span-2 text-[#6B6B6B] font-light">{row.label}</span>
                    <span className="col-span-3 text-[#121212] font-medium pl-4 leading-relaxed">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            // No specs yet — honest placeholder
            <div className="border border-[#EBE8E2] p-5">
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                Detailed specifications are available on request. Our team can provide material
                samples, finish options, and dimension sheets for any piece in the collection.
              </p>
            </div>
          )}

          {/* Variants */}
          {product.variants && product.variants.length > 0 && (
            <div className="border-t border-[#EBE8E2] pt-6">
              <h2 className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-4">
                Available Options
              </h2>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => (
                  <span
                    key={v.name}
                    className="text-[10px] font-sans uppercase tracking-wider px-3 py-1.5 border border-[#EBE8E2] text-[#121212] bg-white"
                  >
                    {v.name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* CTA */}
          {/* Commerce extension point: when e-commerce is enabled, replace this Link with
              an "Add to Cart" / "Configure & Order" button + price display.
              product.price is already typed — just populate it and render here when ready. */}
          <div className="border-t border-[#EBE8E2] pt-8 space-y-4">
            <Link
              to={`/contact?source=furniture&category=${category}&product=${product.id}`}
              className="flex items-center justify-center space-x-2 w-full py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium text-white transition-opacity hover:opacity-90"
              style={{ backgroundColor: FURNITURE_ACCENT }}
            >
              <span>Request a Quote</span>
              <ArrowRight size={13} />
            </Link>
            <div className="grid grid-cols-2 gap-4">
              <a
                href={whatsappLink(
                  `Hello MADIO, I'd like details on ${product.name} (code ${product.sku}): ${absoluteUrl(`/furniture/${product.category}/${product.id}`)}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center space-x-2 py-4 text-[10px] uppercase tracking-[0.2em] font-sans font-medium border border-[#25D366] text-[#128C7E] hover:bg-[#25D366] hover:text-white transition-all duration-300"
              >
                <MessageCircle size={13} />
                <span>WhatsApp</span>
              </a>
              <Link
                to="/visit"
                className="flex items-center justify-center space-x-2 py-4 text-[10px] uppercase tracking-[0.2em] font-sans font-medium border border-[#C5A059] text-[#121212] hover:bg-[#C5A059] hover:text-white transition-all duration-300"
              >
                <MapPin size={13} />
                <span>See it in person</span>
              </Link>
            </div>
            <Link
              to={`/furniture/${category}`}
              className="flex items-center justify-center space-x-2 w-full py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-[#EBE8E2] text-[#6B6B6B] hover:border-[#121212] hover:text-[#121212] transition-all duration-300"
            >
              <ArrowLeft size={13} />
              <span>Back to {categoryMeta?.name}</span>
            </Link>
          </div>

        </div>
      </section>

      {/* ── Prev / Next navigation ── */}
      {(prevProduct || nextProduct) && (
        <section className="border-t border-[#EBE8E2] bg-[#F4F1EA]/40 py-10 px-6 md:px-12">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
            {prevProduct ? (
              <Link
                to={`/furniture/${category}/${prevProduct.id}`}
                className="group flex items-center space-x-3 text-xs font-sans text-[#6B6B6B] hover:text-[#121212] transition-colors duration-200"
              >
                <ArrowLeft
                  size={13}
                  className="group-hover:-translate-x-0.5 transition-transform duration-200"
                />
                <div>
                  <span className="text-[8px] uppercase tracking-[0.2em] text-[#C4B9A8] block">Previous</span>
                  <span className="font-mono text-sm text-[#121212]">{prevProduct.sku}</span>
                </div>
              </Link>
            ) : (
              <div />
            )}
            {nextProduct && (
              <Link
                to={`/furniture/${category}/${nextProduct.id}`}
                className="group flex items-center space-x-3 text-xs font-sans text-[#6B6B6B] hover:text-[#121212] transition-colors duration-200 text-right"
              >
                <div>
                  <span className="text-[8px] uppercase tracking-[0.2em] text-[#C4B9A8] block">Next</span>
                  <span className="font-mono text-sm text-[#121212]">{nextProduct.sku}</span>
                </div>
                <ArrowRight
                  size={13}
                  className="group-hover:translate-x-0.5 transition-transform duration-200"
                />
              </Link>
            )}
          </div>
        </section>
      )}

    </div>
  );
};
