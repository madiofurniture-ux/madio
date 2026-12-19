import React from "react";
import { Link } from "react-router-dom";
import madioLogoFull from "../assets/madio-logo-full.png";
import { BROCHURE_URL } from "../lib/brochure";

export const MadioFooter: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#121212] text-[#F4F1EA] pt-16 pb-8 border-t border-[#2A2A2A]">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 mb-12">

        {/* Brand */}
        <div className="md:col-span-4 space-y-5">
          <Link to="/">
            <img
              src={madioLogoFull}
              alt="MADIO"
              className="h-8 w-auto brightness-0 invert"
            />
          </Link>
          <p className="text-[10px] tracking-[0.2em] uppercase font-sans text-[#C5A059] font-medium">
            Madio Furniture | Madio Architectural Plasters | Madio Doors and Windows
          </p>
          <p className="text-xs text-[#C4B9A8] font-light leading-relaxed max-w-xs mt-2">
            A design-led house of brands developing premium furniture, architectural finishes, and building products.
          </p>
        </div>

        {/* Verticals */}
        <div className="md:col-span-3 lg:col-span-2">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] mb-5">
            Our Brands
          </h4>
          <ul className="space-y-3 text-xs text-[#C4B9A8] font-light">
            <li>
              <Link to="/" className="hover:text-white transition-colors duration-300">
                Madio Furniture
              </Link>
            </li>
            <li>
              <Link to="/map" className="hover:text-white transition-colors duration-300">
                Madio Architectural Plasters (MAP)
              </Link>
            </li>
            <li>
              <Link to="/doors-windows" className="hover:text-white transition-colors duration-300">
                Madio Doors and Windows
              </Link>
            </li>
          </ul>
        </div>

        {/* Group pages */}
        <div className="md:col-span-2">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] mb-5">
            Explore
          </h4>
          <ul className="space-y-3 text-xs text-[#C4B9A8] font-light">
            <li>
              <Link to="/visit" className="hover:text-white transition-colors duration-300">
                Book a Visit
              </Link>
            </li>
            <li>
              <Link to="/architects" className="hover:text-white transition-colors duration-300">
                For Architects &amp; Designers
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white transition-colors duration-300">
                About MADIO
              </Link>
            </li>
            <li>
              <Link to="/sustainability" className="hover:text-white transition-colors duration-300">
                Sustainability
              </Link>
            </li>
            <li>
              <a href={BROCHURE_URL} download className="hover:text-white transition-colors duration-300">
                Brochure (PDF)
              </a>
            </li>
            <li>
              <Link to="/contact?source=general" className="hover:text-white transition-colors duration-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div className="md:col-span-3 lg:col-span-4">
          <h4 className="text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] mb-5">
            Contact
          </h4>
          <ul className="space-y-3 text-xs text-[#C4B9A8] font-light">
            <li>
              <a href="mailto:info@madio.in" className="hover:text-white transition-colors">
                info@madio.in
              </a>
            </li>
            <li>
              <a href="tel:+919948601899" className="hover:text-white transition-colors">
                +91 99486 01899
              </a>
            </li>
            <li>
              <a href="tel:+919948601799" className="hover:text-white transition-colors">
                +91 99486 01799
              </a>
            </li>
            <li>
              <a href="tel:+914035209199" className="hover:text-white transition-colors">
                040 3520 9199
              </a>
            </li>
            <li className="pt-1 leading-relaxed">
              Madio Experience Center<br />
              1st Floor, Road No.1, Plot No.25, Shilpa Hills,<br />
              Kondapur, Hyderabad, Telangana 500084
            </li>
            <li>Open daily · 10 AM – 8 PM</li>
          </ul>
          <Link
            to="/contact?source=general"
            className="inline-block mt-6 text-[10px] uppercase tracking-[0.2em] font-sans border border-[#C5A059] text-[#C5A059] px-4 py-2 hover:bg-[#C5A059] hover:text-white transition-all duration-300"
          >
            Get in Touch
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-[#2A2A2A] flex flex-col md:flex-row items-center justify-between text-[11px] text-[#6B6B6B] font-light gap-3">
        <span>&copy; {currentYear} MADIO. All rights reserved.</span>
        <div className="flex items-center space-x-6">
          <span>Hyderabad, India</span>
          <a
            href="https://wa.me/919948601899"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C5A059] hover:underline transition-colors"
          >
            WhatsApp
          </a>
        </div>
      </div>
    </footer>
  );
};
