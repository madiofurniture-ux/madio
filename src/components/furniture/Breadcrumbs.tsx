import React from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export interface Crumb {
  name: string;
  /** Omit for the current page. */
  to?: string;
}

/** Visible breadcrumb trail; pair with breadcrumbJsonLd() in usePageMeta. */
export const Breadcrumbs: React.FC<{ items: Crumb[]; tone?: "light" | "dark" }> = ({ items, tone = "light" }) => {
  const base = tone === "dark" ? "text-white/55" : "text-brand-grey";
  const hover = tone === "dark" ? "hover:text-white" : "hover:text-brand-black";
  const current = tone === "dark" ? "text-white" : "text-brand-black";
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px] uppercase tracking-[0.2em] ${base}`}>
        {items.map((c, i) => (
          <li key={`${c.name}-${i}`} className="flex items-center gap-2">
            {i > 0 && <ChevronRight size={11} aria-hidden="true" className="opacity-60" />}
            {c.to ? (
              <Link to={c.to} className={`${hover} transition-colors duration-300`}>
                {c.name}
              </Link>
            ) : (
              <span aria-current="page" className={current}>
                {c.name}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
};
