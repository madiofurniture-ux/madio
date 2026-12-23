import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ImageOff } from "lucide-react";

// Shared building blocks for the group pages (home, About, Architects, Visit,
// Sustainability, Contact). They encode the site conventions from the revamp
// brief: container, section rhythm, eyebrow, headings, sharp-cornered buttons.

export const CONTAINER = "mx-auto max-w-7xl px-6 lg:px-10";
export const SECTION = "py-20 lg:py-28";
export const EYEBROW = "text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium font-sans";
export const H1 = "font-serif font-light text-5xl md:text-6xl lg:text-7xl leading-[1.05]";
export const H2 = "font-serif font-light text-4xl md:text-5xl leading-[1.1]";
export const BODY = "text-base md:text-lg leading-relaxed text-brand-grey font-light";
export const BODY_DARK = "text-base md:text-lg leading-relaxed text-white/70 font-light";

const BTN_BASE =
  "inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-sans font-medium transition-colors duration-300 whitespace-nowrap";

export const btn = {
  primary: `${BTN_BASE} bg-charcoal text-white hover:bg-brand-gold hover:text-charcoal`,
  primaryOnDark: `${BTN_BASE} bg-brand-gold text-charcoal hover:bg-white`,
  secondary: `${BTN_BASE} border border-charcoal/80 text-charcoal hover:bg-charcoal hover:text-white`,
  secondaryOnDark: `${BTN_BASE} border border-white/40 text-white hover:border-brand-gold hover:text-brand-gold`,
};

export const Eyebrow: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = "" }) => (
  <span className={`${EYEBROW} flex items-center gap-3 ${className}`}>
    <span aria-hidden="true" className="inline-block w-8 h-px bg-brand-gold" />
    {children}
  </span>
);

/** A text link with an arrow that nudges on hover. */
export const ArrowLink: React.FC<{
  to: string;
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}> = ({ to, children, dark, className = "" }) => {
  const cls = `group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] font-sans font-medium transition-colors ${
    dark ? "text-white hover:text-brand-gold" : "text-charcoal hover:text-brand-gold"
  } ${className}`;
  const inner = (
    <>
      <span>{children}</span>
      <ArrowRight size={13} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
    </>
  );
  return /^(https?:|mailto:|tel:|\/resources\/)/.test(to) ? (
    <a href={to} className={cls} {...(to.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  );
};

/**
 * Clean, on-brand stand-in where a real photo is still missing. Listed in the
 * revamp report so the owner knows which photos to supply.
 */
export const PhotoPlaceholder: React.FC<{ label?: string; className?: string; dark?: boolean }> = ({
  label = "Photo coming soon",
  className = "",
  dark,
}) => (
  <div
    role="img"
    aria-label={label}
    className={`flex flex-col items-center justify-center gap-3 border ${
      dark ? "bg-white/[0.03] border-white/10 text-white/40" : "bg-[#EAE5DB] border-black/5 text-brand-grey/70"
    } ${className}`}
  >
    <ImageOff size={20} strokeWidth={1.25} aria-hidden="true" />
    <span className="text-[10px] uppercase tracking-[0.25em] font-sans">{label}</span>
  </div>
);

/** Inner-page hero: dark, photo on the right (or full-bleed), one H1. */
export const PageHero: React.FC<{
  eyebrow: string;
  title: React.ReactNode;
  intro: React.ReactNode;
  image?: string;
  imageAlt?: string;
  actions?: React.ReactNode;
  aside?: React.ReactNode;
}> = ({ eyebrow, title, intro, image, imageAlt = "", actions, aside }) => (
  <section className="relative bg-charcoal text-white overflow-hidden pt-32 lg:pt-40 pb-16 lg:pb-24">
    <div className={`${CONTAINER} grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end`}>
      <div className="lg:col-span-7 animate-fade-in-up">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className={`${H1} mt-6 text-white`}>{title}</h1>
        <div className={`${BODY_DARK} mt-7 max-w-xl`}>{intro}</div>
        {actions && <div className="mt-10 flex flex-col sm:flex-row gap-3">{actions}</div>}
      </div>
      <div className="lg:col-span-5">
        {image ? (
          <div className="relative aspect-[4/5] overflow-hidden">
            <img
              src={image}
              alt={imageAlt}
              fetchPriority="high"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 ring-1 ring-inset ring-white/10" />
          </div>
        ) : (
          aside
        )}
      </div>
    </div>
  </section>
);

/** Closing band used at the foot of group pages: visit, WhatsApp, enquire. */
export const ClosingCta: React.FC<{
  title: React.ReactNode;
  text: string;
  primary: { label: string; to: string };
  secondary?: { label: string; href: string };
}> = ({ title, text, primary, secondary }) => (
  <section className="bg-charcoal text-white border-t border-white/10">
    <div className={`${CONTAINER} ${SECTION} grid grid-cols-1 lg:grid-cols-12 gap-10 items-end`}>
      <div className="lg:col-span-8 reveal-on-scroll">
        <h2 className={`${H2} text-white`}>{title}</h2>
        <p className={`${BODY_DARK} mt-6 max-w-2xl`}>{text}</p>
      </div>
      <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3 lg:items-stretch">
        <Link to={primary.to} className={btn.primaryOnDark}>
          {primary.label} <ArrowRight size={13} aria-hidden="true" />
        </Link>
        {secondary && (
          <a href={secondary.href} target="_blank" rel="noopener noreferrer" className={btn.secondaryOnDark}>
            {secondary.label}
          </a>
        )}
      </div>
    </div>
  </section>
);
