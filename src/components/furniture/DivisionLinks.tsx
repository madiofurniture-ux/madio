import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import mapLogo from "../../assets/brand/map-logo-white.webp";
import dwLogo from "../../assets/brand/madio-doors-windows-logo-gold.webp";

// Slim cross-link to the other two MADIO divisions, using their official
// logo files unaltered. The full group introduction lives on the home page.
const DIVISIONS = [
  { to: "/map", logo: mapLogo, name: "Madio Architectural Plasters (MAP)", line: "Wall and floor finishes" },
  { to: "/doors-windows", logo: dwLogo, name: "Madio Doors and Windows", line: "Aluminium systems" },
];

export const DivisionLinks: React.FC = () => (
  <section className="bg-charcoal border-t border-white/10">
    <div className="mx-auto max-w-7xl px-6 lg:px-10 py-10 grid grid-cols-1 md:grid-cols-[1fr_auto_auto] items-center gap-8">
      <p className="text-[11px] uppercase tracking-[0.3em] text-white/50">Also from MADIO</p>
      {DIVISIONS.map((d) => (
        <Link
          key={d.to}
          to={d.to}
          className="group flex items-center gap-5 border border-white/10 px-6 py-4 hover:border-brand-gold/60 transition-colors duration-300"
        >
          <img src={d.logo} alt={d.name} loading="lazy" decoding="async" className="h-8 w-auto" />
          <span className="text-[11px] uppercase tracking-[0.2em] text-white/60 group-hover:text-white transition-colors">
            {d.line}
          </span>
          <ArrowRight size={13} aria-hidden="true" className="text-brand-gold transition-transform group-hover:translate-x-1" />
        </Link>
      ))}
    </div>
  </section>
);
