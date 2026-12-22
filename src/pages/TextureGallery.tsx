import React, { useState } from "react";
import { Link } from "react-router-dom";
import { X, ZoomIn, Layers, ArrowRight } from "lucide-react";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";
import { collectionsData } from "../data/collections";
import { materialFamilies, familyByCollection, type MaterialFamily } from "../data/materialFamilies";
import g1Img from "../assets/products/marbre/1.jpg";
import g2Img from "../assets/products/cimento/3.jpg";
import g3Img from "../assets/products/2d-metallics/1.jpg";
import g4Img from "../assets/products/oyster/3.jpg";
import g5Img from "../assets/products/aar-coat/1.jpeg";
import g6Img from "../assets/products/texture-bubbles/1.jpg";
import g7Img from "../assets/products/matt-decor/1.jpg";
import g8Img from "../assets/products/pearl-burst/APB-01.jpg";
import g9Img from "../assets/products/exterior-stucco/1.jpeg";

interface GalleryItem {
  id: string;
  title: string;
  category: MaterialFamily;
  collectionName: string;
  image: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    id: "g1",
    title: "Minimalist Master Suite",
    category: "lime",
    collectionName: "Marbre",
    image: g1Img,
    description: "Satin-sheen polished slaked-lime Marbre wall that acts as a quiet, light-absorbing canvas for the master bedroom."
  },
  {
    id: "g2",
    title: "Monolithic Microcement Lounge",
    category: "microcement",
    collectionName: "Cimento",
    image: g2Img,
    description: "Joint-free, sand-toned Cimento microcement flooring, delivering a continuous floor plane extending out to the patio."
  },
  {
    id: "g3",
    title: "Lustrous Foyer Accents",
    category: "metallic",
    collectionName: "2D Metallics",
    image: g3Img,
    description: "Gold pearl 2D Metallics finish applied in fine cross-hatch striae that responds to changing daylight and warm spotlights."
  },
  {
    id: "g4",
    title: "Wabi-Sabi Kitchen Stucco",
    category: "decorative",
    collectionName: "Oyster",
    image: g4Img,
    description: "A custom fine-sand Oyster plaster giving a soft, cloud-toned visual texture with an organic, chalky matte overlay."
  },
  {
    id: "g5",
    title: "Limestone Facade Cladding",
    category: "lime",
    collectionName: "Aar Coat",
    image: g5Img,
    description: "Weather-resistant, highly breathable exterior Aar Coat limestone plaster, evoking the monumentality of cut rock cliffs."
  },
  {
    id: "g6",
    title: "Urban Industrial Office Walls",
    category: "decorative",
    collectionName: "Texture Bubbles",
    image: g6Img,
    description: "Water-based textured finish with a soft, bubbled surface, used here across office feature walls for tactile depth."
  },
  {
    id: "g7",
    title: "Mineral Wash Library",
    category: "decorative",
    collectionName: "Matt Decor",
    image: g7Img,
    description: "Soft colour-washed Matt Decor finish on brick, giving a velvety, breathable patina."
  },
  {
    id: "g8",
    title: "Eco-Luxe Spa Bathroom",
    category: "metallic",
    collectionName: "Pearl Burst",
    image: g8Img,
    description: "Mica-based Pearl Burst finish with a rugged, high-gloss pearl texture across the walls and bath surround."
  },
  {
    id: "g9",
    title: "Modernist Villa Facade",
    category: "facade",
    collectionName: "Exterior Stucco",
    image: g9Img,
    description: "Flexible, aggregate-based exterior stucco facade system in custom warm off-white, protecting against heavy monsoon cycles."
  }
];

export const TextureGallery: React.FC = () => {
  usePageMeta(
    "Texture Gallery: Lime Plaster, Microcement & Metallic Finishes | Madio Architectural Plasters",
    "Browse Madio Architectural Plasters by material: lime plasters, microcement, mineral stone, metallics, decorative textures and facade finishes, then see samples at the Experience Center in Kondapur, Hyderabad.",
    { jsonLd: [breadcrumbJsonLd([{ name: "Madio Architectural Plasters", path: "/map" }, { name: "Texture Gallery", path: "/map/gallery" }])] }
  );

  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filters = [
    { value: "all", label: "All Materials" },
    ...materialFamilies.map((f) => ({ value: f.id, label: f.label })),
  ];

  const filteredItems = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter((item) => item.category === activeFilter);

  const familiesShown = activeFilter === "all"
    ? materialFamilies
    : materialFamilies.filter((f) => f.id === activeFilter);

  return (
    <div className="texture-overlay min-h-screen pt-36 pb-24 bg-[#F4F1EA]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header Section */}
        <div className="max-w-3xl mb-16 reveal-on-scroll">
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold block mb-4">
            Aesthetic Portfolio
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-light text-[#121212] mb-6 leading-tight">
            The Texture <span className="italic font-normal text-[#C5A059]">Gallery</span>
          </h1>
          <p className="text-sm md:text-base text-[#6B6B6B] font-light leading-relaxed">
            Browse the full Madio Architectural Plasters range by what it is made of: lime plasters, microcement, mineral stone grains, metallics, decorative textures and facade finishes. Every finish has its own page with shades and specs, and samples to see and touch at our Experience Center in Kondapur.
          </p>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap items-center gap-x-8 gap-y-4 border-b border-[#EBE8E2] pb-6 mb-12 reveal-on-scroll">
          {filters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value)}
              className={`text-xs uppercase tracking-[0.2em] font-sans transition-all duration-300 pb-2 border-b relative -bottom-[2px] cursor-pointer ${
                activeFilter === filter.value
                  ? "text-[#C5A059] border-[#C5A059] font-medium"
                  : "text-[#6B6B6B] border-transparent hover:text-[#121212]"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Masonry-style Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item, index) => (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="bg-[#F4F1EA]/40 border border-[#EBE8E2] group cursor-pointer overflow-hidden relative shadow-sm hover:shadow-md transition-all duration-300 reveal-on-scroll"
              style={{ transitionDelay: `${index * 0.08}s` }}
            >
              {/* Photo */}
              <div className="h-[380px] overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 brightness-95"
                />
                
                {/* Hover overlay with zoom icon */}
                <div className="absolute inset-0 bg-[#121212]/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="p-4 bg-white/90 backdrop-blur-sm rounded-full text-[#121212] scale-75 group-hover:scale-100 transition-transform duration-300">
                    <ZoomIn size={20} />
                  </div>
                </div>
              </div>

              {/* Caption */}
              <div className="p-6">
                <span className="text-[9px] tracking-[0.2em] uppercase text-[#C5A059] font-sans font-semibold">
                  {item.collectionName}
                </span>
                <h3 className="text-lg font-serif font-light text-[#121212] mt-1 group-hover:text-[#C5A059] transition-colors duration-300">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

        {filteredItems.length === 0 && (
          <p className="text-sm text-[#6B6B6B] font-light mb-4">
            Project photos for this material are on their way. Browse the finishes below in the meantime.
          </p>
        )}

        {/* Every finish, grouped by material */}
        <section className="mt-24" aria-labelledby="finishes-by-material">
          <div className="max-w-3xl mb-12 reveal-on-scroll">
            <span className="text-[10px] tracking-[0.3em] uppercase text-[#C5A059] font-sans font-semibold block mb-4">
              The Full Range
            </span>
            <h2 id="finishes-by-material" className="text-3xl md:text-4xl font-serif font-light text-[#121212] leading-tight">
              Every finish, <span className="italic font-normal text-[#C5A059]">by material</span>
            </h2>
          </div>

          <div className="space-y-16">
            {familiesShown.map((family) => {
              const finishes = collectionsData.filter((c) => familyByCollection[c.id] === family.id);
              if (finishes.length === 0) return null;
              return (
                <div key={family.id}>
                  <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-2 border-b border-[#EBE8E2] pb-4 mb-8">
                    <h3 className="text-2xl font-serif font-light text-[#121212]">{family.label}</h3>
                    <p className="text-xs text-[#6B6B6B] font-light leading-relaxed md:max-w-md md:text-right">{family.blurb}</p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {finishes.map((c) => (
                      <Link
                        key={c.id}
                        to={`/map/products/${c.id}`}
                        className="group bg-white/40 border border-[#EBE8E2] hover:shadow-md transition-all duration-300 flex flex-col"
                      >
                        <div className="h-56 overflow-hidden relative bg-[#EBE8E2]">
                          <img
                            src={c.image}
                            alt={c.photoPending ? `${c.name} colour swatch` : `${c.name} ${c.tagline.toLowerCase()}`}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                          />
                          {c.photoPending && (
                            <span className="absolute bottom-3 left-3 bg-white/90 text-[9px] tracking-[0.2em] uppercase text-[#6B6B6B] font-sans px-2 py-1">
                              Site photos coming soon
                            </span>
                          )}
                        </div>
                        <div className="p-5 flex-1 flex flex-col">
                          <span className="text-[9px] tracking-[0.2em] uppercase text-[#C5A059] font-sans font-semibold">
                            {c.tagline}
                          </span>
                          <h4 className="text-lg font-serif font-light text-[#121212] mt-1 group-hover:text-[#C5A059] transition-colors duration-300">
                            {c.name}
                          </h4>
                          {c.shadesCount.trim() !== "" && (
                            <span className="text-xs text-[#6B6B6B] font-light mt-1">{c.shadesCount}</span>
                          )}
                          <span className="mt-auto pt-4 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#121212] group-hover:text-[#C5A059] transition-colors">
                            View finish <ArrowRight size={12} />
                          </span>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Lightbox Modal */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-[#121212]/95 flex items-center justify-center p-4 md:p-8 animate-fade-in">
            {/* Close trigger background */}
            <div className="absolute inset-0 cursor-zoom-out" onClick={() => setSelectedItem(null)} />

            {/* Modal Box */}
            <div className="relative z-10 bg-[#F4F1EA] w-full max-w-6xl max-h-[90vh] overflow-y-auto grid grid-cols-1 lg:grid-cols-12 shadow-2xl animate-fade-in-up">
              
              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="absolute top-4 right-4 z-20 p-2 bg-white/90 hover:bg-white text-[#121212] hover:text-[#C5A059] transition-all shadow-sm focus:outline-none"
                aria-label="Close Lightbox"
              >
                <X size={20} />
              </button>

              {/* Photo Area */}
              <div className="lg:col-span-8 bg-black h-[50vh] lg:h-[80vh] flex items-center justify-center overflow-hidden">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Metadata Area */}
              <div className="lg:col-span-4 p-8 md:p-10 flex flex-col justify-between h-full bg-[#F4F1EA]">
                <div className="space-y-8">
                  <div>
                    <span className="text-[10px] tracking-[0.25em] uppercase text-[#C5A059] font-sans font-semibold block mb-2">
                      Project Highlight
                    </span>
                    <h2 className="text-2xl md:text-3xl font-serif font-light text-[#121212] leading-tight">
                      {selectedItem.title}
                    </h2>
                  </div>

                  <p className="text-xs text-[#6B6B6B] font-light leading-relaxed">
                    {selectedItem.description}
                  </p>

                  <div className="border-t border-[#EBE8E2] pt-6 space-y-4 text-xs">
                    <div className="flex items-center space-x-3.5">
                      <Layers size={15} className="text-[#C5A059]" />
                      <div>
                        <span className="text-[10px] uppercase text-[#6B6B6B] block">Finish System</span>
                        <span className="text-[#121212] font-medium">{selectedItem.collectionName} Collection</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="pt-8 border-t border-[#EBE8E2] mt-12 flex flex-col sm:flex-row gap-4">
                  <Link
                    to={`/contact?source=map&collection=${encodeURIComponent(selectedItem.collectionName.toLowerCase().replace(/\s+/g, "-"))}`}
                    className="flex-1 bg-[#121212] text-white text-center py-3 text-[10px] uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#C5A059] transition-colors"
                  >
                    Request Sample Spec
                  </Link>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
