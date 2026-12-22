import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, SITE_URL } from "../lib/seo";
import { ConsultBand, DWPageHero, SectionHeading } from "../components/dw/DWUI";
import { OpeningTypeGrid, SystemPicks } from "../components/dw/OpeningTypeGrid";
import { FaqSection } from "../components/FaqSection";
import { hingedMeshTypes, meshFaqs, meshMaterials, slidingDoorTypes, slidingWindowTypes } from "../data/dwOpenings";
import { DW_BASE } from "../data/dwArchitect";
import { dwSystems } from "../data/doorsWindows";

const PATH = `${DW_BASE}/mosquito-mesh`;
const meshTypes = [...slidingWindowTypes, ...slidingDoorTypes, ...hingedMeshTypes].filter((t) => t.mesh);

export const DWMosquitoMesh: React.FC = () => {
  usePageMeta(
    "Aluminium Windows & Doors with Mosquito Mesh, Hyderabad | Madio Doors & Windows",
    "Mosquito mesh for aluminium sliding windows, sliding doors and casement windows in Hyderabad: SS 304 or fibreglass mesh shutters on a 3-track frame or as an inner hinged shutter, measured and fitted by Madio.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Doors & Windows", path: DW_BASE },
          { name: "Mosquito Mesh", path: PATH },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Mosquito mesh for aluminium windows and doors",
          serviceType: "Mosquito mesh and insect screens for aluminium windows and doors: supply and installation",
          url: absoluteUrl(PATH),
          provider: { "@id": `${SITE_URL}/#organization` },
          brand: { "@type": "Brand", name: "Madio Doors and Windows" },
          areaServed: [
            { "@type": "City", name: "Hyderabad" },
            { "@type": "State", name: "Telangana" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Mosquito mesh options",
            itemListElement: meshTypes.map((t) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Product", name: `Aluminium ${t.name}`, description: `${t.how} Best for: ${t.use}.` },
            })),
          },
        },
        faqJsonLd(meshFaqs),
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      <DWPageHero
        eyebrow="Mosquito Mesh"
        breadcrumb="Mosquito Mesh"
        title={
          <>
            Fresh air in, <span className="italic text-[#C5A059]">mosquitoes out.</span>
          </>
        }
        intro="Evenings with the windows open, without the mosquitoes. We build the mesh into the window itself: a mesh shutter on the third track of a sliding window or door, or an inner mesh shutter on a casement, so it is part of the window rather than a screen added later."
      />

      <section className="py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Where the mesh goes"
            title="Mosquito mesh for sliding windows, sliding doors and casements."
            intro="Pick the opening first, then the mesh. Sizes shown are examples from our opening schedule; we measure every opening on site."
          />
          <OpeningTypeGrid items={meshTypes} />
        </div>
      </section>

      <section className="border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Mesh material"
            title="Stainless steel or fibreglass?"
            intro="Both keep mosquitoes out. The difference is how they wear and how they look."
          />
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {meshMaterials.map((m) => (
              <li key={m.name} className="border border-[#EBE8E2] p-6 bg-[#F4F1EA]/50">
                <h3 className="text-lg font-serif font-light text-[#121212] mb-2">{m.name}</h3>
                <p className="text-sm text-[#6B6B6B] font-light leading-relaxed">{m.body}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Systems"
            title="Sliding systems that take a mesh shutter."
            intro="Mesh needs a third track, so choose a 3-track frame. These sliding systems come in 3-track versions."
          />
          <SystemPicks
            ids={["vista-slim", "ultra-slim", "elite-gulf", "retro-gulf", "eco-gulf"]}
            note={(id) => dwSystems.find((s) => s.id === id)?.specs.netOption}
          />
          <p className="mt-8 text-sm text-[#6B6B6B] font-light leading-relaxed max-w-2xl">
            See every sliding type on our{" "}
            <Link to={`${DW_BASE}/sliding-windows-doors`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
              aluminium sliding windows and doors
            </Link>{" "}
            page.
          </p>
        </div>
      </section>

      <FaqSection
        items={meshFaqs}
        title={
          <>
            Mosquito mesh, <span className="italic text-[#C5A059]">answered.</span>
          </>
        }
      />

      <ConsultBand
        title={
          <>
            Which windows need <span className="italic text-[#C5A059]">mesh</span>?
          </>
        }
        body="Tell us the rooms and send a few photos or the drawings. We will suggest where mesh makes sense, measure on site and quote each opening."
      />
    </div>
  );
};
