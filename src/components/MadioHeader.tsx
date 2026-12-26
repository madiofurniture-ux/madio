import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { ChevronDown, Menu, MessageCircle, Phone, X, ArrowRight } from "lucide-react";
import madioLogo from "../assets/madio-logo.png";
import furnitureLogo from "../assets/brand/madio-furniture-logo-cream.webp";
import mapLogo from "../assets/brand/map-logo-white.webp";
import dwLogo from "../assets/brand/madio-doors-windows-logo-gold.webp";
import { dwNavLinks } from "../data/dwNav";
import { dwExtraLinks } from "../lib/dwExtraPages";
import { furnitureCategories } from "../../shared/furnitureCategories";
import { EXPERIENCE_CENTER, PHONES, EMAIL, whatsappLink } from "../data/business";

// Site header for every public page (MadioLayout). Desktop (xl+): the three
// divisions with a dark mega panel each (official division logo, one line on
// what the division makes, its pages), then the group pages and two calls to
// action: WhatsApp and Book a visit. Below xl: a full-screen menu with the
// same structure as accordions and one-tap call / WhatsApp / visit buttons.
// The Doors & Windows sub-pages come from dwNav / dwExtraPages, so the
// division's own navigation keeps working without editing its files.

interface SubLink {
  path: string;
  label: string;
}
interface Division {
  key: string;
  label: string;
  fullName: string;
  path: string;
  logo: string;
  logoClass: string;
  blurb: string;
  links: SubLink[];
}

const furnitureLinks: SubLink[] = [
  { path: "/furniture", label: "All furniture" },
  ...furnitureCategories.filter((c) => c.isPopulated).map((c) => ({ path: `/furniture/${c.id}`, label: c.name })),
];

const mapLinks: SubLink[] = [
  { path: "/map", label: "Overview" },
  { path: "/map/products", label: "All Finishes" },
  { path: "/map/technical-data", label: "Technical Data" },
  { path: "/map/colors", label: "Shade Library" },
  { path: "/map/gallery", label: "Gallery" },
  { path: "/map/stencils", label: "Stencils" },
  { path: "/map/about", label: "About MAP" },
];

const dwLinks: SubLink[] = [
  ...dwNavLinks.filter((l) => l.end),
  ...dwExtraLinks,
  ...dwNavLinks.filter((l) => !l.end && !dwExtraLinks.some((e) => e.path === l.path)),
];

const DIVISIONS: Division[] = [
  {
    key: "furniture",
    label: "Furniture",
    fullName: "Madio Furniture",
    path: "/furniture",
    logo: furnitureLogo,
    logoClass: "h-7",
    blurb: "Beds, daybeds, sofas, office and outdoor furniture, mirrors, wall art and clocks for homes and hospitality.",
    links: furnitureLinks,
  },
  {
    key: "map",
    label: "Architectural Plasters",
    fullName: "Madio Architectural Plasters (MAP)",
    path: "/map",
    logo: mapLogo,
    logoClass: "h-8",
    blurb: "Microcement, Venetian plaster, stone, metallic and facade finishes, supplied and applied by our own team.",
    links: mapLinks,
  },
  {
    key: "dw",
    label: "Doors & Windows",
    fullName: "Madio Doors and Windows",
    path: "/doors-windows",
    logo: dwLogo,
    logoClass: "h-8",
    blurb: "Architectural aluminium systems: ultra-slim sliding, casement, folding, large-format glazing and glass partitions.",
    links: dwLinks,
  },
];

const GROUP_LINKS: SubLink[] = [
  { path: "/about", label: "About" },
  { path: "/architects", label: "Architects" },
  { path: "/sustainability", label: "Green Building" },
  { path: "/visit", label: "Visit" },
  { path: "/contact", label: "Contact" },
];

const VISIT_MESSAGE = "Hello MADIO, I'd like to visit the Experience Center in Kondapur.";

const topLinkBase =
  "relative inline-flex items-center gap-1 py-2 text-[13.5px] font-sans font-normal whitespace-nowrap transition-colors duration-300 " +
  "after:absolute after:left-0 after:-bottom-0.5 after:h-px after:bg-brand-gold after:transition-all after:duration-300";
const topLink = (active: boolean) =>
  `${topLinkBase} ${active ? "text-brand-gold after:w-full" : "text-white/75 hover:text-white after:w-0 hover:after:w-full"}`;

export const MadioHeader: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openPanel, setOpenPanel] = useState<string | null>(null);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setMobileOpen(false);
    setOpenPanel(null);
  }, [location.pathname, location.search]);

  // Lock page scroll behind the mobile menu; Escape closes menus.
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setOpenPanel(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  const inDivision = (d: Division) => location.pathname === d.path || location.pathname.startsWith(`${d.path}/`);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,padding,border-color] duration-500 border-b ${
          scrolled || openPanel ? "bg-charcoal/95 backdrop-blur-md border-white/10 py-3" : "bg-charcoal/70 backdrop-blur-md border-white/5 py-5"
        }`}
        onMouseLeave={() => setOpenPanel(null)}
      >
        <div className="mx-auto max-w-[1440px] px-6 lg:px-10 flex items-center justify-between gap-6">
          <Link to="/" className="shrink-0 select-none" aria-label="MADIO home">
            <img
              src={madioLogo}
              alt="MADIO"
              width={2314}
              height={349}
              className="h-6 md:h-7 w-auto"
              style={{ filter: "brightness(0) invert(1)" }}
            />
          </Link>

          <nav aria-label="Main" className="hidden xl:flex items-center gap-6 2xl:gap-8 flex-1 justify-center min-w-0">
            {DIVISIONS.map((d) => (
              <div key={d.key} className="relative" onMouseEnter={() => setOpenPanel(d.key)}>
                <Link
                  to={d.path}
                  className={topLink(inDivision(d))}
                  aria-haspopup="true"
                  aria-expanded={openPanel === d.key}
                  onFocus={() => setOpenPanel(d.key)}
                >
                  {d.label}
                  <ChevronDown
                    size={12}
                    aria-hidden="true"
                    className={`transition-transform duration-300 ${openPanel === d.key ? "rotate-180" : ""}`}
                  />
                </Link>
              </div>
            ))}
            <span aria-hidden="true" className="w-px h-4 bg-white/15" />
            {GROUP_LINKS.filter((l) => l.path !== "/visit").map((l) => (
              <NavLink
                key={l.path}
                to={l.path}
                className={({ isActive }) => topLink(isActive)}
                onMouseEnter={() => setOpenPanel(null)}
                onFocus={() => setOpenPanel(null)}
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={whatsappLink(VISIT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Message MADIO on WhatsApp"
              className="hidden sm:inline-flex items-center justify-center w-10 h-10 border border-white/15 text-white/80 hover:text-brand-gold hover:border-brand-gold transition-colors"
            >
              <MessageCircle size={16} aria-hidden="true" />
            </a>
            <Link
              to="/visit"
              className="hidden md:inline-flex shrink-0 whitespace-nowrap items-center gap-2 h-10 px-5 text-[10px] uppercase tracking-[0.22em] font-sans font-medium bg-brand-gold text-charcoal hover:bg-white transition-colors"
            >
              Book a visit
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen((o) => !o)}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 text-white/85 hover:text-brand-gold"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              aria-controls="site-menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Desktop mega panels */}
        {DIVISIONS.map((d) => (
          <div
            key={d.key}
            className={`hidden xl:block absolute inset-x-0 top-full bg-charcoal border-y border-white/10 shadow-2xl transition-all duration-300 ${
              openPanel === d.key ? "opacity-100 visible translate-y-0" : "opacity-0 invisible -translate-y-1 pointer-events-none"
            }`}
            onMouseEnter={() => setOpenPanel(d.key)}
          >
            <div className="mx-auto max-w-[1440px] px-10 py-10 grid grid-cols-12 gap-10">
              <div className="col-span-4 border-r border-white/10 pr-10">
                <img src={d.logo} alt={d.fullName} className={`${d.logoClass} w-auto`} loading="lazy" decoding="async" />
                <p className="mt-6 text-sm text-white/60 font-light leading-relaxed">{d.blurb}</p>
                <Link
                  to={d.path}
                  className="mt-6 inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-brand-gold hover:text-white transition-colors"
                >
                  Explore {d.label} <ArrowRight size={12} aria-hidden="true" />
                </Link>
              </div>
              <ul className="col-span-8 grid grid-cols-3 gap-x-10 gap-y-1 content-start">
                {d.links.map((s) => (
                  <li key={s.path}>
                    <NavLink
                      to={s.path}
                      end
                      className={({ isActive }) =>
                        `block py-2.5 border-b border-white/5 text-[13px] font-light transition-colors ${
                          isActive ? "text-brand-gold" : "text-white/75 hover:text-white"
                        }`
                      }
                    >
                      {s.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </header>

      {/* Mobile / tablet menu */}
      <div
        id="site-menu"
        className={`xl:hidden fixed inset-0 z-40 bg-charcoal flex flex-col pt-20 transition-[opacity,transform] duration-500 ${
          mobileOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}
        aria-hidden={!mobileOpen}
      >
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 sm:px-10 py-6">
          <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold mb-2">Our divisions</p>
          <ul className="border-t border-white/10">
            {DIVISIONS.map((d) => {
              const open = mobileSection === d.key;
              return (
                <li key={d.key} className="border-b border-white/10">
                  <div className="flex items-center justify-between gap-3">
                    <Link
                      to={d.path}
                      tabIndex={mobileOpen ? 0 : -1}
                      className={`py-5 text-2xl font-serif font-light leading-tight ${inDivision(d) ? "text-brand-gold" : "text-white"}`}
                    >
                      {d.fullName}
                    </Link>
                    <button
                      type="button"
                      tabIndex={mobileOpen ? 0 : -1}
                      onClick={() => setMobileSection(open ? null : d.key)}
                      aria-expanded={open}
                      aria-label={`${open ? "Hide" : "Show"} ${d.fullName} pages`}
                      className="shrink-0 w-11 h-11 inline-flex items-center justify-center text-white/60"
                    >
                      <ChevronDown size={18} className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
                    </button>
                  </div>
                  <ul className={`grid grid-cols-2 gap-x-4 overflow-hidden transition-all duration-300 ${open ? "max-h-[520px] pb-5" : "max-h-0"}`}>
                    {d.links.map((s) => (
                      <li key={s.path}>
                        <Link
                          to={s.path}
                          tabIndex={mobileOpen && open ? 0 : -1}
                          className="block py-2 text-sm text-white/60 hover:text-brand-gold font-light"
                        >
                          {s.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              );
            })}
          </ul>
          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-x-6">
            {[
              { path: "/about", label: "About MADIO" },
              { path: "/architects", label: "For Architects & Designers" },
              { path: "/visit", label: "Visit the Experience Center" },
              { path: "/sustainability", label: "Green Building & Sustainability" },
              { path: "/contact", label: "Contact" },
            ].map((l) => (
              <li key={l.path}>
                <NavLink
                  to={l.path}
                  tabIndex={mobileOpen ? 0 : -1}
                  className={({ isActive }) => `block py-3 text-lg font-serif font-light ${isActive ? "text-brand-gold" : "text-white/80"}`}
                >
                  {l.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="shrink-0 border-t border-white/10 px-6 sm:px-10 py-6 bg-white/[0.03]">
          <div className="grid grid-cols-3 gap-2">
            <a
              href={`tel:${PHONES[0].tel}`}
              tabIndex={mobileOpen ? 0 : -1}
              className="flex flex-col items-center gap-1.5 py-3 border border-white/15 text-white text-[10px] uppercase tracking-[0.18em]"
            >
              <Phone size={16} aria-hidden="true" /> Call
            </a>
            <a
              href={whatsappLink(VISIT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex flex-col items-center gap-1.5 py-3 border border-white/15 text-white text-[10px] uppercase tracking-[0.18em]"
            >
              <MessageCircle size={16} aria-hidden="true" /> WhatsApp
            </a>
            <Link
              to="/visit"
              tabIndex={mobileOpen ? 0 : -1}
              className="flex flex-col items-center justify-center gap-1.5 py-3 bg-brand-gold text-charcoal text-[10px] uppercase tracking-[0.18em] font-medium"
            >
              Book a visit
            </Link>
          </div>
          <p className="mt-4 text-xs text-white/50 font-light">
            {EXPERIENCE_CENTER.name}, Kondapur, Hyderabad · Open daily, 10 AM to 8 PM · {EMAIL}
          </p>
        </div>
      </div>
    </>
  );
};
