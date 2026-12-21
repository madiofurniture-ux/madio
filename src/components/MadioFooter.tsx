import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, MapPin, MessageCircle, Phone, Mail, Clock } from "lucide-react";
import madioLogoFull from "../assets/madio-logo-full.png";
import { BROCHURE_URL, BROCHURE_NOTE } from "../lib/brochure";
import { EXPERIENCE_CENTER, PHONES, EMAIL, whatsappLink, mailtoLink } from "../data/business";

// Site footer: a closing call to action, then the three divisions with their
// main pages, the group pages, and every published contact detail from
// src/data/business.ts (address, phones, hours, email, WhatsApp, brochure).

const columns: { title: string; links: { label: string; to: string }[] }[] = [
  {
    title: "Madio Furniture",
    links: [
      { label: "Overview", to: "/furniture" },
      { label: "Beds", to: "/furniture/beds" },
      { label: "Daybeds", to: "/furniture/daybeds" },
      { label: "Office Furniture & Sofa", to: "/furniture/office-furniture-sofa" },
      { label: "Outdoor", to: "/furniture/outdoor" },
    ],
  },
  {
    title: "Madio Architectural Plasters (MAP)",
    links: [
      { label: "Overview", to: "/map" },
      { label: "Collections", to: "/map/products" },
      { label: "Texture Gallery", to: "/map/gallery" },
      { label: "Color Library", to: "/map/colors" },
      { label: "Stencils", to: "/map/stencils" },
    ],
  },
  {
    title: "Madio Doors and Windows",
    links: [
      { label: "Overview", to: "/doors-windows" },
      { label: "Architectural Systems", to: "/doors-windows/systems" },
      { label: "Design & Materials", to: "/doors-windows/design-materials" },
      { label: "Technical Resources", to: "/doors-windows/resources" },
      { label: "Discuss a Project", to: "/doors-windows/consultation" },
    ],
  },
  {
    title: "MADIO",
    links: [
      { label: "About MADIO", to: "/about" },
      { label: "For Architects & Designers", to: "/architects" },
      { label: "Visit the Experience Center", to: "/visit" },
      { label: "Sustainability", to: "/sustainability" },
      { label: "Contact", to: "/contact" },
    ],
  },
];

const linkCls = "text-[13px] text-white/55 font-light hover:text-white transition-colors duration-300";

export const MadioFooter: React.FC = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal text-white border-t border-white/10" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        MADIO site footer
      </h2>

      {/* Closing call to action */}
      <div className="border-b border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-14 lg:py-16 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.3em] text-brand-gold font-medium">Madio Experience Center · Kondapur</p>
            <p className="mt-4 font-serif font-light text-3xl md:text-4xl leading-tight max-w-2xl">
              Furniture, finishes and door and window systems, under one roof.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/visit"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium bg-brand-gold text-charcoal hover:bg-white transition-colors"
            >
              Book a visit <ArrowRight size={13} aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink("Hello MADIO, I have an enquiry.")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 text-[11px] uppercase tracking-[0.2em] font-medium border border-white/30 text-white hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              <MessageCircle size={14} aria-hidden="true" /> WhatsApp us
            </a>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Brand + contact */}
        <div className="lg:col-span-4 space-y-6">
          <Link to="/" aria-label="MADIO home" className="inline-block">
            <img src={madioLogoFull} alt="MADIO" width={2322} height={1687} loading="lazy" decoding="async" className="h-16 w-auto brightness-0 invert" />
          </Link>
          <p className="text-sm text-white/55 font-light leading-relaxed max-w-sm">
            A Hyderabad house of three brands: Madio Furniture, Madio Architectural Plasters (MAP) and Madio Doors and Windows.
          </p>
          <ul className="space-y-3 text-[13px] text-white/65 font-light">
            <li className="flex gap-3">
              <MapPin size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <address className="not-italic leading-relaxed">
                {EXPERIENCE_CENTER.name}
                <br />
                {EXPERIENCE_CENTER.streetLine},
                <br />
                {EXPERIENCE_CENTER.locality}
                <br />
                <a href={EXPERIENCE_CENTER.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-brand-gold hover:text-white">
                  Get directions
                </a>
              </address>
            </li>
            <li className="flex gap-3">
              <Clock size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <span>{EXPERIENCE_CENTER.hours}</span>
            </li>
            <li className="flex gap-3">
              <Phone size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <span className="flex flex-wrap gap-x-3 gap-y-1">
                {PHONES.map((p) => (
                  <a key={p.tel} href={`tel:${p.tel}`} className="hover:text-white">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex gap-3">
              <Mail size={15} className="mt-0.5 shrink-0 text-brand-gold" aria-hidden="true" />
              <a href={mailtoLink("Enquiry from madio.io")} className="hover:text-white">
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>

        {/* Link columns */}
        <nav aria-label="Footer" className="lg:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          {columns.map((c) => (
            <div key={c.title}>
              <h3 className="font-sans text-[10px] uppercase tracking-[0.22em] text-brand-gold font-medium mb-5 leading-relaxed">{c.title}</h3>
              <ul className="space-y-3">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className={linkCls}>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 md:col-span-4 border-t border-white/10 pt-8 flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
            <div>
              <p className="text-sm text-white font-light">The MADIO brochure</p>
              <p className="text-xs text-white/45 font-light mt-1">{BROCHURE_NOTE}</p>
            </div>
            <a
              href={BROCHURE_URL}
              download
              className="inline-flex items-center gap-2 self-start sm:self-auto px-5 py-3 text-[10px] uppercase tracking-[0.22em] border border-white/25 text-white hover:border-brand-gold hover:text-brand-gold transition-colors"
            >
              <Download size={13} aria-hidden="true" /> Download PDF
            </a>
          </div>
        </nav>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-[11px] text-white/40 font-light">
          <span>&copy; {year} MADIO. All rights reserved.</span>
          <span className="flex items-center gap-6">
            <Link to="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <span>Kondapur, Hyderabad, Telangana, India</span>
          </span>
        </div>
      </div>
    </footer>
  );
};
