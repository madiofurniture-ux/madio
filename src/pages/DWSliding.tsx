import React from "react";
import { Link } from "react-router-dom";
import { usePageMeta } from "../hooks/usePageMeta";
import { absoluteUrl, breadcrumbJsonLd, faqJsonLd, SITE_URL } from "../lib/seo";
import { ConsultBand, DWPageHero, SectionHeading } from "../components/dw/DWUI";
import { OpeningTypeGrid, SystemPicks } from "../components/dw/OpeningTypeGrid";
import { FaqSection } from "../components/FaqSection";
import { slidingDoorTypes, slidingFaqs, slidingWindowTypes } from "../data/dwOpenings";
import { DW_BASE } from "../data/dwArchitect";
import { DW_WARRANTY, dwSystems } from "../data/doorsWindows";

const PATH = `${DW_BASE}/sliding-windows-doors`;
const warrantyText = DW_WARRANTY.replace(" Years", "-year");

// Sliding systems in the Madio catalogue, largest first.
const slidingSystemIds = [
  "imperial-slim",
  "imperial-slim-concealed",
  "imperial-slim-side-concealed",
  "vista-slim",
  "elite-gulf",
  "ultra-slim",
  "retro-gulf",
  "eco-gulf",
];

export const DWSliding: React.FC = () => {
  usePageMeta(
    "Aluminium Sliding Windows & Sliding Doors in Hyderabad | Madio Doors & Windows",
    `Aluminium sliding windows and sliding doors in Hyderabad: 2-track, 3-track with mosquito mesh, centre-opening, concealed-frame and slim-line, measured and installed by Madio, with a ${warrantyText} warranty per system.`,
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Doors & Windows", path: DW_BASE },
          { name: "Sliding Windows & Doors", path: PATH },
        ]),
        {
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Aluminium sliding windows and sliding doors",
          serviceType: "Aluminium sliding windows and doors: design, site measurement, supply and installation",
          url: absoluteUrl(PATH),
          provider: { "@id": `${SITE_URL}/#organization` },
          brand: { "@type": "Brand", name: "Madio Doors and Windows" },
          areaServed: [
            { "@type": "City", name: "Hyderabad" },
            { "@type": "State", name: "Telangana" },
          ],
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: "Sliding window and door types",
            itemListElement: [...slidingWindowTypes, ...slidingDoorTypes].map((t) => ({
              "@type": "Offer",
              itemOffered: { "@type": "Product", name: `Aluminium ${t.name}`, description: `${t.how} Best for: ${t.use}.` },
            })),
          },
        },
        faqJsonLd(slidingFaqs),
      ],
    },
  );

  return (
    <div className="bg-[#F4F1EA]">
      <DWPageHero
        eyebrow="Sliding Windows & Doors"
        breadcrumb="Sliding Windows & Doors"
        title={
          <>
            Aluminium sliding windows and doors, <span className="italic text-[#C5A059]">sized to your openings.</span>
          </>
        }
        intro="A sliding window or door opens without swinging into the room, so furniture can sit close and the glass can be wide. Here is every way we offer one, from a simple 2-track bedroom window to a concealed-frame door across a whole living room, so you can pick what suits each room."
      >
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
          {[
            ["#windows", "Sliding windows"],
            ["#doors", "Sliding doors"],
            ["#systems", "Systems"],
            [`${DW_BASE}/mosquito-mesh`, "With mosquito mesh"],
          ].map(([href, label]) =>
            href.startsWith("#") ? (
              <a
                key={href}
                href={href}
                className="text-[10px] uppercase tracking-[0.18em] font-sans border border-white/20 text-white/70 hover:border-[#C5A059] hover:text-white px-3 py-2 transition-colors"
              >
                {label}
              </a>
            ) : (
              <Link
                key={href}
                to={href}
                className="text-[10px] uppercase tracking-[0.18em] font-sans border border-white/20 text-white/70 hover:border-[#C5A059] hover:text-white px-3 py-2 transition-colors"
              >
                {label}
              </Link>
            ),
          )}
        </nav>
      </DWPageHero>

      <section id="windows" className="scroll-mt-24 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Sliding Windows"
            title="Aluminium sliding windows, room by room."
            intro="A 2-track window opens half its width. A 3-track frame adds a third track for a mosquito-mesh shutter or a third glass shutter. Sizes shown are examples from our opening schedule; we measure every opening on site before drawing it."
          />
          <OpeningTypeGrid items={slidingWindowTypes} />
        </div>
      </section>

      <section id="doors" className="scroll-mt-24 border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Sliding Doors"
            title="Aluminium sliding doors for balconies, terraces and gardens."
            intro="From a two-panel balcony door to a floor-to-ceiling sliding door that opens a living room to the garden. Larger doors take thicker glass, up to 38 mm on the Imperial Slim, on rollers rated up to 500 kg with multi-point locks."
          />
          <OpeningTypeGrid items={slidingDoorTypes} />
          <p className="mt-8 text-sm text-[#6B6B6B] font-light leading-relaxed max-w-2xl">
            Want to see what a sliding door would look like in your own opening?{" "}
            <Link to={DW_BASE} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
              Open the sliding window in 3D
            </Link>{" "}
            on our Doors &amp; Windows page, or{" "}
            <Link to={`${DW_BASE}/systems`} className="text-[#121212] underline underline-offset-4 hover:text-[#C5A059]">
              compare all systems
            </Link>
            .
          </p>
        </div>
      </section>

      <section id="systems" className="scroll-mt-24 border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Sliding Systems"
            title="Eight sliding systems, from concealed-frame glass walls to everyday windows."
            intro={`Each opening type above is built on one of these aluminium systems, with a ${warrantyText} warranty per system written down at handover. Open a system to see its full specification.`}
          />
          <SystemPicks
            ids={slidingSystemIds}
            note={(id) => dwSystems.find((s) => s.id === id)?.specs.netOption}
          />
        </div>
      </section>

      <FaqSection
        items={slidingFaqs}
        title={
          <>
            Sliding windows and doors, <span className="italic text-[#C5A059]">answered.</span>
          </>
        }
      />

      <ConsultBand
        title={
          <>
            Tell us about your <span className="italic text-[#C5A059]">openings</span>.
          </>
        }
        body="Send the drawings or a few photos of the openings. We will suggest the sliding type and system for each room, measure on site and send a quotation, opening by opening."
      />
    </div>
  );
};
