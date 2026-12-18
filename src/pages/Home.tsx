import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { collectionsData } from "../data/collections";
import heroImg from "../assets/products/cimento/8.jpg";
import editorialMain from "../assets/products/exterior-stucco/2.jpeg";
import editorialDetail from "../assets/products/marbre/4.jpg";
import galleryImg1 from "../assets/products/cimento/3.jpg";
import galleryImg2 from "../assets/products/marbre/3.jpg";
import galleryImg3 from "../assets/products/exterior-stucco/3.jpeg";
import { usePageMeta } from "../hooks/usePageMeta";
import { faqJsonLd } from "../lib/seo";
import { mapFaqs } from "../data/faqs";
import { FaqSection } from "../components/FaqSection";
import { ScrollCue } from "../components/ScrollCue";
import { WhoWeWorkWith, ProjectSteps } from "../components/PeopleAndProcess";
import mapLogo from "../assets/brand/map-logo-white.webp";

// Placeholder values ("TODO" or empty) in the data stay off the page.
const hasValue = (v: string) => v.trim() !== "" && v.trim().toLowerCase() !== "todo";

export const Home: React.FC = () => {
  usePageMeta(
    "Madio Architectural Plasters (MAP) | Microcement & Venetian Plaster, Hyderabad",
    "Madio Architectural Plasters (MAP), Hyderabad: microcement, Venetian plaster, exterior stucco and metallic decorative finishes for homes, hotels and commercial interiors across India.",
    { jsonLd: [faqJsonLd(mapFaqs)] }
  );

  // Select 3 highlight collections for home page
  const highlightCollections = collectionsData.filter((c) =>
    ["cimento", "marbre", "metallics-2d", "oyster"].includes(c.id)
  );

  return (
    <div className="texture-overlay min-h-screen pt-20">
      {/* 1. HERO SECTION */}
      <section className="relative h-[95vh] flex items-center justify-center bg-cream overflow-hidden">
        {/* Background Image with Dark/Warm Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Luxury architectural space with textured finishes"
            fetchPriority="high"
            className="w-full h-full object-cover brightness-[0.75] contrast-[1.05]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121212]/70 via-transparent to-[#121212]/35" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 text-center text-white flex flex-col items-center">
          <img
            src={mapLogo}
            alt="Madio Architectural Plasters (MAP)"
            width={1400}
            height={416}
            className="w-56 md:w-80 h-auto mb-8 animate-fade-in"
          />

          <h1 className="text-4xl md:text-7xl lg:text-8xl font-serif font-light tracking-wide leading-[1.1] mb-6 animate-fade-in-up">
            Sculpting Space <br />
            <span className="italic font-normal text-[#C5A059]">With Texture</span>
          </h1>

          <p className="text-sm md:text-lg tracking-wider font-light text-[#F4F1EA]/95 max-w-2xl mb-12 leading-relaxed animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
            Microcement, Venetian plaster, lime wash and stucco, made and applied by our own team in Hyderabad. We work with architects, designers and homeowners to get the wall in the drawing onto the wall in the room.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-5 animate-fade-in-up" style={{ animationDelay: "0.4s" }}>
            <Link
              to="/map/products"
              className="w-full sm:w-auto px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-all duration-300 shadow-md"
            >
              Explore Collections
            </Link>
            <Link
              to="/contact?source=map"
              className="w-full sm:w-auto px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-white text-white hover:bg-white hover:text-[#121212] transition-all duration-300"
            >
              Request Sample
            </Link>
          </div>
        </div>

        <ScrollCue />
      </section>

      {/* 2. EDITORIAL INTRO SECTION */}
      <section className="py-24 md:py-32 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <div className="lg:col-span-5 reveal-on-scroll">
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-medium block mb-4">
              The MAP Philosophy
            </span>
            <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212] leading-tight mb-8">
              A wall you want to <span className="italic font-normal text-[#C5A059]">touch</span>.
            </h2>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed mb-6">
              Paint covers a wall. A plaster finish becomes part of it: the soft cloud of a Venetian plaster, the quiet grain of microcement, the chalky depth of lime. That is the work we love, and it is the only work we do at MAP.
            </p>
            <p className="text-sm text-[#6B6B6B] font-light leading-relaxed mb-8">
              We formulate our finishes and apply them with our own team, so the person who matched your shade is part of the same crew that trowels it on. Architects and interior designers bring us a drawing or a mood board, and we help them find the finish, the shade and the texture that carries it through.
            </p>
            <Link
              to="/map/about"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] hover:text-[#C5A059] transition-colors group"
            >
              <span>Our Story</span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>

          <div className="lg:col-span-7 grid grid-cols-12 gap-4 items-center reveal-on-scroll" style={{ transitionDelay: "0.2s" }}>
            <div className="col-span-8 overflow-hidden">
              <img
                src={editorialMain}
                alt="Exterior stucco architectural finish"
                className="w-full h-[380px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
            <div className="col-span-4 overflow-hidden relative -left-8 top-12 shadow-xl border-4 border-[#F4F1EA]">
              <img
                src={editorialDetail}
                alt="Marbre plaster texture detail"
                className="w-full h-[220px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED COLLECTIONS */}
      <section className="py-24 md:py-32 bg-[#F4F1EA]/60 border-t border-[#EBE8E2]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 reveal-on-scroll">
            <div>
              <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-medium block mb-4">
                Curated Materials
              </span>
              <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212]">
                The Signature Collections
              </h2>
            </div>
            <Link
              to="/map/products"
              className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans font-medium text-[#121212] hover:text-[#C5A059] transition-colors mt-6 md:mt-0 group"
            >
              <span>View All Collections</span>
              <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>

          {/* Grid of Highlighted Collections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {highlightCollections.map((col, index) => (
              <div
                key={col.id}
                className="bg-[#F4F1EA] overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 border border-[#EBE8E2] reveal-on-scroll flex flex-col justify-between group"
                style={{ transitionDelay: `${index * 0.1}s` }}
              >
                <div>
                  <div className="h-[280px] overflow-hidden relative">
                    <img
                      src={col.image}
                      alt={col.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    {hasValue(col.shadesCount) && (
                      <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-1.5 text-[10px] tracking-widest uppercase font-sans text-[#121212]">
                        {col.shadesCount}
                      </div>
                    )}
                  </div>
                  <div className="p-8 md:p-10">
                    <span className="text-[10px] tracking-[0.2em] uppercase text-[#C5A059] font-sans font-semibold mb-2 block">
                      {col.tagline}
                    </span>
                    <h3 className="text-2xl md:text-3xl font-serif font-light text-[#121212] mb-4">
                      {col.name}
                    </h3>
                    <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                      {col.description.slice(0, 160)}...
                    </p>
                  </div>
                </div>
                <div className="px-8 pb-8 pt-0">
                  <Link
                    to={`/map/products/${col.id}`}
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-[0.2em] font-sans text-[#121212] hover:text-[#C5A059] transition-colors font-medium border-b border-[#121212] hover:border-[#C5A059] pb-1"
                  >
                    <span>View Specifications</span>
                    <ArrowRight size={12} />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <WhoWeWorkWith
        title={<>Made for the people <span className="italic text-[#C5A059]">who shape spaces</span></>}
        intro="Every project starts with a person and a picture of how the room should feel. Here is how we help each of them."
        items={[
          {
            who: "Architects & interior designers",
            title: "Your design, carried through",
            body: "Send us the drawing or the mood board. We courier physical mock-up boards to your office, match shades to your palette, and keep the finish true to what you specified.",
          },
          {
            who: "Builders & developers",
            title: "One team from sample to site",
            body: "Lobbies, show flats and facades. Approve a finish once and the same team formulates and applies it, flat after flat.",
          },
          {
            who: "Homeowners",
            title: "See it before you choose it",
            body: "Walk into the Experience Center in Kondapur any day from 10 AM to 8 PM, touch the finishes and take a sample home.",
          },
          {
            who: "Hotels, offices & retail",
            title: "Surfaces with character",
            body: "Seamless walls and floors for receptions, restaurants and stores, where a space has to look good and keep working every day.",
          },
        ]}
      />

      <ProjectSteps
        eyebrow="How a MAP project runs"
        title={<>From first sample <span className="italic text-[#C5A059]">to finished wall</span></>}
        intro="No surprises at handover. You see the real finish, in your own light, before a single wall is touched."
        steps={[
          { title: "Talk to us", body: "Visit the Experience Center, message us on WhatsApp, or share your drawings. Tell us about the space and the feeling you want." },
          { title: "See it in your own light", body: "We prepare a physical mock-up board in your chosen shade and texture, and courier it to your office or site anywhere in India." },
          { title: "Choose and specify", body: "Every finish has its own page with where it works best and the details we have on it, so it is easy to put into your specification. We are happy to answer anything it doesn't cover." },
          { title: "Applied by our own team", body: "Our applicators prepare the surface and lay the finish, coat by coat, and walk you through the result at handover." },
        ]}
      />

      {/* 4. TEXTURE GALLERY PEEK */}
      <section className="py-24 md:py-32 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto px-6 md:px-12 text-center mb-16 reveal-on-scroll">
          <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-medium block mb-4">
            Visual Portfolio
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-light text-[#121212] max-w-2xl mx-auto leading-tight">
            Finishes in real rooms
          </h2>
        </div>

        <div className="max-w-[1600px] mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <div className="h-[450px] overflow-hidden group relative reveal-on-scroll">
            <img
              src={galleryImg1}
              alt="Cimento microcement finish"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            <div className="absolute inset-0 bg-[#121212]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-medium">Cimento System</span>
              <p className="text-lg font-serif font-light tracking-wide mt-1">Minimalist Concrete Lounge</p>
            </div>
          </div>

          <div className="h-[450px] overflow-hidden group relative reveal-on-scroll" style={{ transitionDelay: "0.15s" }}>
            <img
              src={galleryImg2}
              alt="Marbre Venetian plaster finish"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            <div className="absolute inset-0 bg-[#121212]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-medium">Marbre</span>
              <p className="text-lg font-serif font-light tracking-wide mt-1">Venetian Plaster Finish</p>
            </div>
          </div>

          <div className="h-[450px] overflow-hidden group relative reveal-on-scroll" style={{ transitionDelay: "0.3s" }}>
            <img
              src={galleryImg3}
              alt="Exterior stucco facade finish"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
            />
            <div className="absolute inset-0 bg-[#121212]/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <div className="absolute bottom-6 left-6 text-white translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[9px] uppercase tracking-[0.2em] text-[#C5A059] font-medium">Exterior Stucco</span>
              <p className="text-lg font-serif font-light tracking-wide mt-1">Architectural Facade Plaster</p>
            </div>
          </div>
        </div>

        <div className="text-center reveal-on-scroll">
          <Link
            to="/map/gallery"
            className="inline-block border border-[#121212] px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium text-[#121212] hover:bg-[#121212] hover:text-white transition-all duration-300"
          >
            Enter Full Gallery
          </Link>
        </div>
      </section>

      <FaqSection
        items={mapFaqs}
        title={<>Plasters &amp; microcement, <span className="italic text-[#C5A059]">answered.</span></>}
      />

      {/* 5. LUXURY QUOTE CTA SECTION */}
      <section className="py-24 md:py-32 bg-[#C4B9A8] text-[#121212] relative overflow-hidden">
        {/* Abstract Gold Glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#C5A059]/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center reveal-on-scroll">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold mb-6 block">
            Start a conversation
          </span>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-serif font-light leading-tight mb-8">
            Tell us about the wall <br />
            <span className="italic font-normal text-[#C5A059]">you have in mind</span>
          </h2>
          <p className="text-xs md:text-sm text-[#6B6B6B] font-light leading-relaxed max-w-2xl mx-auto mb-12">
            A home, a hotel lobby, a store or a show flat. Send us a photo or a drawing and we will suggest a finish, send you a physical sample board, or walk you through the options in person at Kondapur.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/contact?source=map"
              className="w-full sm:w-auto px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-[#121212] hover:text-white transition-all duration-300"
            >
              Ask for a sample board
            </Link>
            <Link
              to="/visit"
              className="w-full sm:w-auto px-10 py-4 text-xs uppercase tracking-[0.25em] font-sans font-medium border border-[#121212] text-[#121212] hover:border-[#C5A059] hover:text-[#C5A059] transition-all duration-300"
            >
              Book a visit
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
