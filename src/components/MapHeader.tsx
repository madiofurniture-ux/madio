import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X, ArrowRight, ChevronDown } from "lucide-react";
// Official MAP logo (Drive "MADIO Brand Logos (Official)"), white on the charcoal bar.
import mapLogo from "../assets/brand/map-logo-white.webp";
import { EXPERIENCE_CENTER, PHONES } from "../data/business";

const NAV = [
  { path: "/map/products", label: "Collections" },
  { path: "/map/gallery", label: "Gallery" },
  { path: "/map/colors", label: "Colours" },
  { path: "/map/stencils", label: "Stencils" },
  { path: "/map/about", label: "About" },
  { path: "/visit", label: "Visit" },
];

const OTHER = [
  { to: "/", label: "Madio Furniture" },
  { to: "/doors-windows", label: "Madio Doors & Windows" },
];

export const MapHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Only the MAP landing has a dark full-bleed hero under the bar.
  const overHero = location.pathname.replace(/\/$/, "") === "/map";

  useEffect(() => setOpen(false), [location]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 h-16 transition-colors duration-500 ${
          scrolled || open || !overHero ? "bg-charcoal/95 backdrop-blur-md border-b border-white/10" : "bg-gradient-to-b from-charcoal/80 to-charcoal/0"
        }`}
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10 h-full flex items-center justify-between gap-6">
          <Link to="/map" className="shrink-0" aria-label="Madio Architectural Plasters (MAP) home">
            <img src={mapLogo} alt="Madio Architectural Plasters (MAP)" width={1400} height={416} className="h-8 w-auto" />
          </Link>

          <nav aria-label="MAP" className="hidden lg:flex items-center gap-7">
            {NAV.map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                className={({ isActive }) =>
                  `text-[11px] uppercase tracking-[0.2em] transition-colors ${isActive ? "text-brand-gold" : "text-white/75 hover:text-white"}`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <div className="relative group">
              <button type="button" className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white">
                MADIO <ChevronDown size={12} aria-hidden="true" />
              </button>
              <div className="absolute right-0 top-full pt-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible group-focus-within:opacity-100 group-focus-within:visible transition-opacity">
                <div className="bg-charcoal border border-white/10 py-2 min-w-[220px]">
                  {OTHER.map((o) => (
                    <Link key={o.to} to={o.to} className="block px-5 py-2.5 text-[11px] uppercase tracking-[0.15em] text-white/75 hover:text-brand-gold">
                      {o.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/contact?source=map"
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 text-[11px] uppercase tracking-[0.2em] bg-brand-gold text-charcoal hover:bg-white transition-colors"
            >
              Request a quote <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="lg:hidden p-2 -mr-2 text-white"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`lg:hidden fixed inset-0 z-40 bg-charcoal text-white pt-16 transition-opacity duration-300 ${
          open ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
        aria-hidden={!open}
      >
        <nav aria-label="MAP mobile" className="mx-auto max-w-7xl px-6 py-10 flex flex-col gap-5">
          <NavLink to="/map" end className={({ isActive }) => `font-serif font-light text-3xl ${isActive ? "text-brand-gold" : "text-white"}`}>
            MAP home
          </NavLink>
          {NAV.map((l) => (
            <NavLink key={l.path} to={l.path} className={({ isActive }) => `font-serif font-light text-3xl ${isActive ? "text-brand-gold" : "text-white"}`}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/contact?source=map" className="mt-4 inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] bg-brand-gold text-charcoal">
            Request a quote <ArrowRight size={13} />
          </Link>
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col gap-3">
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold">Other MADIO brands</span>
            {OTHER.map((o) => (
              <Link key={o.to} to={o.to} className="text-lg font-serif font-light text-white/80">
                {o.label}
              </Link>
            ))}
          </div>
          <p className="mt-6 text-xs text-white/50 leading-relaxed">
            {EXPERIENCE_CENTER.locality} · {EXPERIENCE_CENTER.hours}
            <br />
            <a href={`tel:${PHONES[0].tel}`} className="hover:text-white">{PHONES[0].label}</a>
          </p>
        </nav>
      </div>
    </>
  );
};
