import React from "react";
import { MapPin, Clock, Phone, MessageCircle, ArrowRight } from "lucide-react";
import { EXPERIENCE_CENTER_ADDRESS } from "../data/experienceCenter";

// "See it in person" band for product pages: the Experience Center's
// published address, hours and numbers, with directions and a WhatsApp
// message that names the product the visitor wants to see. Every detail
// here is already published on the site (footer, contact page, schema).
const MAPS_URL = "https://maps.google.com/?q=Madio+Experience+Center+Shilpa+Hills+Kondapur+Hyderabad";
const WHATSAPP = "919948601899";

export const ExperienceCenterBand: React.FC<{
  /** What the visitor wants to see, e.g. "the Titan 40" or "Cimento microcement". */
  product: string;
  brand: string;
  eyebrow?: string;
}> = ({ product, brand, eyebrow = "See it in person" }) => {
  const message = `Hello ${brand}, I'd like to visit the Experience Center to see ${product}.`;
  return (
    <section className="bg-white border-t border-[#EBE8E2] py-16 md:py-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
        <div className="lg:col-span-5">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium text-[#C5A059] block mb-4">{eyebrow}</span>
          <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-tight">
            See {product} at the <span className="italic text-[#C5A059]">Experience Center</span>.
          </h2>
          <p className="mt-5 text-sm text-[#6B6B6B] font-light leading-relaxed max-w-md">
            Walk in any day, or message us first so the team can have it ready to show you.
          </p>
        </div>
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-[#EBE8E2] border border-[#EBE8E2]">
          <div className="bg-[#F4F1EA]/50 p-6">
            <MapPin size={16} className="text-[#C5A059] mb-3" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-2">Madio Experience Center</p>
            <address className="not-italic text-sm text-[#6B6B6B] font-light leading-relaxed">{EXPERIENCE_CENTER_ADDRESS}</address>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] font-sans text-[#C5A059] hover:text-[#121212] transition-colors"
            >
              Get directions <ArrowRight size={11} />
            </a>
          </div>
          <div className="bg-[#F4F1EA]/50 p-6">
            <Clock size={16} className="text-[#C5A059] mb-3" aria-hidden="true" />
            <p className="text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] mb-2">Open every day</p>
            <p className="text-sm text-[#6B6B6B] font-light">10:00 AM to 8:00 PM (IST)</p>
            <a href="tel:+919948601899" className="mt-4 flex items-center gap-2 text-sm text-[#121212] hover:text-[#C5A059] transition-colors">
              <Phone size={13} aria-hidden="true" /> +91 99486 01899
            </a>
            <a
              href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 px-5 py-3 text-[10px] uppercase tracking-[0.2em] font-sans font-medium bg-[#121212] text-white hover:bg-[#C5A059] transition-colors"
            >
              <MessageCircle size={13} aria-hidden="true" /> Plan my visit
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
