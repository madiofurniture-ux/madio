import React from "react";
import { Link } from "react-router-dom";
import { Shield, Sparkles, Compass, MapPin } from "lucide-react";
import aboutHero from "../assets/products/exterior-stucco/4.jpeg";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";

export const About: React.FC = () => {
  usePageMeta(
    "About Madio Architectural Plasters (MAP) | Decorative Plaster Brand, Hyderabad",
    "Madio Architectural Plasters (MAP) is MADIO's decorative plaster and architectural surfaces brand in Hyderabad: microcement, Venetian plaster, metallic and facade finishes.",
    { jsonLd: [breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "About", path: "/map/about" }])] }
  );

  return (
    <div className="texture-overlay min-h-screen pt-36 pb-24 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Title */}
        <div className="max-w-3xl mb-20 reveal-on-scroll">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold block mb-4">
            Who we are
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] leading-tight mb-8">
            People who care about <br />
            how a <span className="italic font-normal text-[#C5A059]">wall feels</span>.
          </h1>
          <p className="text-base md:text-lg text-[#6B6B6B] font-light leading-relaxed">
            Madio Architectural Plasters (MAP) is the decorative plaster brand of MADIO in Hyderabad. We make microcement, Venetian plaster, lime wash, stucco and metallic finishes, and we apply them with our own team. Our job is simple to say and hard to do well: help architects, designers and homeowners turn an idea for a surface into a finished wall or floor they love living with.
          </p>
        </div>

        {/* Large Brand Visual & Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center mb-28">
          <div className="lg:col-span-7 overflow-hidden reveal-on-scroll">
            <img
              src={aboutHero}
              alt="Exterior stucco architectural finish on a building facade"
              className="w-full h-[450px] object-cover hover:scale-105 transition-transform duration-700 shadow-sm"
            />
          </div>
          <div className="lg:col-span-5 space-y-6 reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
            <h2 className="text-2xl md:text-3xl font-serif font-light text-[#121212]">
              Made in Hyderabad, <br />
              specified <span className="italic font-normal text-[#C5A059]">across India</span>.
            </h2>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
              We started in Hyderabad and we still do things the hands-on way. A designer sends us a reference, we make a sample board, we adjust the shade and texture together, and the same team then lays the finish on site.
            </p>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">
              Our sample boards travel to architecture offices across India, and we supply homes, hotels, offices and stores in Mumbai, Bangalore, Delhi, Chennai and beyond. If you are nearby, come and see us: the Experience Center in Kondapur is open every day from 10 AM to 8 PM.
            </p>
            <div className="pt-4 border-t border-[#EBE8E2] flex items-center space-x-3 text-[#121212]">
              <MapPin size={18} className="text-[#C5A059]" />
              <span className="text-xs uppercase tracking-widest font-sans font-medium">
                HQ: Shilpa Hills, Kondapur, Hyderabad
              </span>
            </div>
          </div>
        </div>

        {/* The Pillars / Strengths */}
        <div className="mb-28">
          <div className="text-center max-w-2xl mx-auto mb-16 reveal-on-scroll">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-medium block mb-3">
              What we stand for
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-light text-[#121212]">
              How we like to work
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Pillar 1 */}
            <div className="bg-[#F4F1EA]/60 p-10 border border-[#EBE8E2] reveal-on-scroll flex flex-col items-start space-y-6">
              <div className="p-3 bg-white border border-[#EBE8E2]">
                <Shield size={20} className="text-[#C5A059]" />
              </div>
              <h3 className="text-xl font-serif font-light text-[#121212]">
                Honest materials
              </h3>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                Our finishes are built from mineral ingredients such as lime, quartz sand and natural carbonates. We tell you plainly where each one works best, inside or out, wet or dry, so it is chosen for the right place from the start.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="bg-[#F4F1EA]/60 p-10 border border-[#EBE8E2] reveal-on-scroll flex flex-col items-start space-y-6" style={{ transitionDelay: "0.15s" }}>
              <div className="p-3 bg-white border border-[#EBE8E2]">
                <Sparkles size={20} className="text-[#C5A059]" />
              </div>
              <h3 className="text-xl font-serif font-light text-[#121212]">
                Made to your idea
              </h3>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                A raw, weathered crust or a soft polished glow, a shade pulled from a fabric swatch or a stone you love. We work the texture and colour with you until the sample matches what you have in mind.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="bg-[#F4F1EA]/60 p-10 border border-[#EBE8E2] reveal-on-scroll flex flex-col items-start space-y-6" style={{ transitionDelay: "0.3s" }}>
              <div className="p-3 bg-white border border-[#EBE8E2]">
                <Compass size={20} className="text-[#C5A059]" />
              </div>
              <h3 className="text-xl font-serif font-light text-[#121212]">
                Beside you on site
              </h3>
              <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                We send physical A4 sample boards so you can judge a finish in real light, and our own applicators lay it, so there is one team to talk to from the first sample to the last coat.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center mt-24 reveal-on-scroll">
          <span className="text-xs uppercase tracking-[0.2em] text-[#6B6B6B] block mb-4">Have a space in mind?</span>
          <Link
            to="/contact?source=map"
            className="inline-block px-12 py-4 bg-[#C5A059] text-white text-xs uppercase tracking-[0.25em] font-sans font-medium hover:bg-[#121212] transition-colors duration-300"
          >
            Ask for a sample board
          </Link>
          <Link
            to="/visit"
            className="inline-block ml-0 sm:ml-4 mt-4 sm:mt-0 px-12 py-4 border border-[#121212] text-[#121212] text-xs uppercase tracking-[0.25em] font-sans font-medium hover:border-[#C5A059] hover:text-[#C5A059] transition-colors duration-300"
          >
            Book a visit
          </Link>
        </div>

      </div>
    </div>
  );
};
