import React from "react";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
// Official MAP logo (Drive "MADIO Brand Logos (Official)").
import mapLogo from "../assets/brand/map-logo-white.webp";
import { EMAIL, EXPERIENCE_CENTER, PHONES, whatsappLink } from "../data/business";
import { finishesInFamily, materialFamilies } from "./map/mapData";

export const MapFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-white/70 pt-20 pb-10 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          <div className="lg:col-span-4">
            <Link to="/map" aria-label="Madio Architectural Plasters (MAP) home">
              <img src={mapLogo} alt="Madio Architectural Plasters (MAP)" width={1400} height={416} loading="lazy" className="h-10 w-auto" />
            </Link>
            <p className="text-sm leading-relaxed mt-6 max-w-sm">
              Microcement, Venetian and lime plasters, mineral and facade finishes, formulated and applied in-house. A
              MADIO brand, Hyderabad.
            </p>
            <div className="mt-8 flex flex-col sm:flex-row gap-3">
              <Link
                to="/contact?source=map"
                className="inline-flex items-center justify-center px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] bg-brand-gold text-charcoal hover:bg-white transition-colors"
              >
                Request a quote
              </Link>
              <a
                href={whatsappLink("Hello Madio Architectural Plasters, I have a question about your finishes.")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-[11px] uppercase tracking-[0.2em] border border-white/30 text-white hover:border-brand-gold hover:text-brand-gold transition-colors"
              >
                <MessageCircle size={14} /> WhatsApp
              </a>
            </div>
          </div>

          <nav aria-label="MAP finishes" className="lg:col-span-5 grid grid-cols-2 gap-x-8 gap-y-8">
            {materialFamilies.map((f) => (
              <div key={f.id}>
                <h2 className="text-[10px] uppercase tracking-[0.25em] text-brand-gold mb-3">{f.label}</h2>
                <ul className="space-y-2 text-sm">
                  {finishesInFamily(f.id).map((c) => (
                    <li key={c.id}>
                      <Link to={`/map/products/${c.id}`} className="hover:text-white transition-colors">
                        {c.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="lg:col-span-3 space-y-5 text-sm">
            <h2 className="text-[10px] uppercase tracking-[0.25em] text-brand-gold">{EXPERIENCE_CENTER.name}</h2>
            <p className="flex items-start gap-3">
              <MapPin size={15} className="text-brand-gold shrink-0 mt-0.5" aria-hidden="true" />
              <a href={EXPERIENCE_CENTER.mapsUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed hover:text-white">
                {EXPERIENCE_CENTER.fullAddress}
              </a>
            </p>
            <p className="text-white/50">{EXPERIENCE_CENTER.hours}</p>
            <p className="flex items-start gap-3">
              <Phone size={14} className="text-brand-gold shrink-0 mt-1" aria-hidden="true" />
              <span className="flex flex-col">
                {PHONES.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-white">{p.label}</a>
                ))}
              </span>
            </p>
            <p className="flex items-center gap-3">
              <Mail size={14} className="text-brand-gold shrink-0" aria-hidden="true" />
              <a href={`mailto:${EMAIL}`} className="hover:text-white">{EMAIL}</a>
            </p>
          </div>
        </div>

        <div className="pt-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between text-xs text-white/40">
          <p>&copy; {year} Madio Architectural Plasters (MAP), a MADIO brand.</p>
          <nav aria-label="MAP pages" className="flex flex-wrap gap-x-6 gap-y-2">
            <Link to="/map/gallery" className="hover:text-white">Gallery</Link>
            <Link to="/map/colors" className="hover:text-white">Colour library</Link>
            <Link to="/map/stencils" className="hover:text-white">Stencils</Link>
            <Link to="/architects" className="hover:text-white">For architects</Link>
            <Link to="/" className="hover:text-white">Madio Furniture</Link>
            <Link to="/doors-windows" className="hover:text-white">Madio Doors &amp; Windows</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
};
