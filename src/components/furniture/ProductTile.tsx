import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { FurnitureProduct } from "../../data/furniture";
import { responsiveImg } from "../../lib/image";
import { hasName, productPath, productTitle } from "./catalog";
import { PhotoPlaceholder } from "./PhotoPlaceholder";

/**
 * Product card used on category grids and "more like this" rows. Catalogue
 * photography mixes cut-outs on white and styled room shots, so every image
 * sits contained on the same warm tile (multiply blends white backgrounds
 * into it) and the grid reads as one collection.
 */
export const ProductTile: React.FC<{
  product: FurnitureProduct;
  /** Eager-load the first row; everything else lazy. */
  eager?: boolean;
  sizes?: string;
}> = ({ product, eager = false, sizes = "(min-width: 1280px) 22vw, (min-width: 768px) 30vw, 46vw" }) => {
  const img = product.images[0];
  const title = productTitle(product);
  return (
    <Link
      to={productPath(product)}
      className="group flex flex-col bg-white border border-black/10 hover:border-brand-gold/50 transition-colors duration-500"
    >
      <div className="relative aspect-square overflow-hidden bg-[#F6F3EC]">
        {img ? (
          <img
            {...responsiveImg(img, sizes, 600)}
            alt={`${title} — Madio Furniture`}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className="absolute inset-0 h-full w-full object-contain p-4 md:p-6 mix-blend-multiply transition-transform duration-[1200ms] ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <PhotoPlaceholder code={product.sku} />
        )}
      </div>
      <div className="flex items-start justify-between gap-3 border-t border-black/10 px-4 py-4">
        <div className="min-w-0">
          <p className="font-serif text-lg font-light leading-snug text-brand-black truncate group-hover:text-brand-gold transition-colors duration-300">
            {hasName(product) ? product.name : title}
          </p>
          <p className="mt-1 font-mono text-[11px] tracking-wider text-brand-grey">{product.sku}</p>
        </div>
        <ArrowUpRight
          size={15}
          aria-hidden="true"
          className="mt-1 shrink-0 text-brand-gold transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
};
