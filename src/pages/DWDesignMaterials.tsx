import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  dwOpeningSystems,
  dwSystems,
  getCategoryMeta,
  systemsInFamily,
  materialComparison,
  aluminiumAdvantages,
  windowDoorTypologies,
  performanceStandards,
} from "../data/doorsWindows";
import { DW_BASE } from "../data/dwArchitect";
import { usePageMeta } from "../hooks/usePageMeta";
import { breadcrumbJsonLd } from "../lib/seo";
import { ConsultBand, DataTable, DWPageHero, OpeningTypes, SectionHeading } from "../components/dw/DWUI";

const DASH = "—";

const sections = [
  { id: "profiles", label: "Aluminium Profiles" },
  { id: "glazing", label: "Glass & Glazing" },
  { id: "partitions", label: "Glass Partitions" },
  { id: "hardware", label: "Hardware" },
  { id: "finishes", label: "Finishes" },
  { id: "configurations", label: "Opening Configurations" },
  { id: "mesh", label: "Insect Mesh" },
  { id: "standards", label: "Performance Standards" },
  { id: "aluminium", label: "Why Aluminium" },
];

// Finishes as the current catalogue describes them: powder coating, done
// in-house by the production partner, in a wide range of colour options.
const finishes = [
  {
    title: "Powder-coated finish",
    body: "A durable powder-coated finish on every profile, applied in-house by our production partner for a consistent result.",
  },
  {
    title: "A wide range of colours",
    body: "A wide range of colour options to suit the elevation, for example matte black, bronze, champagne, silver or white.",
  },
  {
    title: "Does not fade or peel",
    body: "Aluminium resists rust and corrosion and does not fade, warp or peel, so the finish keeps its look.",
  },
  {
    title: "Easy to clean",
    body: "A wipe-clean surface that needs no sanding, sealing or painting over the life of the window.",
  },
];

const hardwarePoints = ["Strictly tested", "Multi-point locking", "Top & bottom multi locking", "Smooth, silent sliding", "Rollers up to 500 kg"];

export const DWDesignMaterials: React.FC = () => {
  usePageMeta(
    "Design & Materials | Aluminium Profiles, Glass, Hardware & Finishes | Madio Doors & Windows",
    "Aluminium profiles, glass ranges, premium-grade tested hardware, powder-coated finishes in a wide range of colours, and opening configurations across the Madio Doors & Windows range.",
    {
      jsonLd: [
        breadcrumbJsonLd([
          { name: "Doors & Windows", path: DW_BASE },
          { name: "Design & Materials", path: `${DW_BASE}/design-materials` },
        ]),
      ],
    },
  );

  const bifold = getCategoryMeta("bifold");
  const rowValue = (id: string, re: RegExp) =>
    dwSystems.find((s) => s.id === id)?.specRows.filter((r) => re.test(r.label)).map((r) => r.value).join(" · ") || DASH;

  return (
    <div className="bg-[#F4F1EA]">
      <DWPageHero
        eyebrow="Design & Materials"
        breadcrumb="Design & Materials"
        title={
          <>
            Every element, <span className="italic text-[#C5A059]">considered together.</span>
          </>
        }
        intro="Profile, glass, hardware and finish decide how an opening looks, performs and ages. Here is what each Madio system offers, from the catalogue data."
      >
        <nav aria-label="On this page" className="mt-10 flex flex-wrap gap-2">
          {sections.map((s) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="text-[10px] uppercase tracking-[0.18em] font-sans border border-white/20 text-white/70 hover:border-[#C5A059] hover:text-white px-3 py-2 transition-colors"
            >
              {s.label}
            </a>
          ))}
        </nav>
      </DWPageHero>

      <section id="profiles" className="scroll-mt-24 py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Aluminium Profiles"
            title="Slim sightlines, strong aluminium."
            intro="Slim aluminium profiles, with interlock sightlines from 17 mm on the Imperial Slim and Vista Slim. Dimensions are as the Madio catalogue states them for each system."
          />
          <DataTable
            caption="Profile dimensions by system (mm)"
            headers={["System", "2-Track", "3-Track", "Frame / Visible Height", "Interlock", "Joints (Track / Sash)"]}
            rows={dwOpeningSystems.map((s) => [
              s.name,
              rowValue(s.id, /^2-Track|^Track Depth/),
              rowValue(s.id, /^3-Track/),
              rowValue(s.id, /^Frame Height/) !== DASH ? rowValue(s.id, /^Frame Height/) : s.family === "casement" ? "50 mm visible" : DASH,
              s.specs.interlock ?? DASH,
              [rowValue(s.id, /^Track Joint/), rowValue(s.id, /^Sash Joint/)].filter((v) => v !== DASH).join(" / ") || DASH,
            ])}
          />
          <p className="mt-3 text-[11px] text-[#6B6B6B] font-light">
            2-track and 3-track values are frame width, or depth / height where the catalogue gives both.
          </p>
        </div>
      </section>

      <section id="glazing" className="scroll-mt-24 border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Glass & Glazing"
            title="Glass chosen for each opening."
            intro="Each system takes a stated glass thickness, from 4 mm up to 38 mm (20 – 38 mm on the Imperial Slim). The glass type is chosen for each opening within that range, and specially designed glass options help reduce outside noise. The range each window and door system takes, and the sizes it supports, are below."
          />
          <DataTable
            caption="Glazing range by system"
            headers={["System", "Glass Range", "Max Height", "Max Width", "Roller Capacity"]}
            rows={dwOpeningSystems.map((s) => [
              s.name,
              s.specs.glassThickness ?? DASH,
              s.specs.maxHeight ?? DASH,
              s.specs.maxWidth ?? DASH,
              s.specs.loadCapacity ?? DASH,
            ])}
          />
        </div>
      </section>

      <section id="partitions" className="scroll-mt-24 border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Glass Partitions"
            title="Eight partition systems, single and double glass."
            intro="Toughened glass on powder-coated profiles, from the 16 × 25 mm Ultraslim to the 100 mm Grandwall."
          />
          <DataTable
            caption="Glass partition systems"
            headers={["System", "Glass", "Profile / Board", "Finish", "Special Feature"]}
            rows={systemsInFamily("glass-partitions").map((s) => [
              s.name,
              rowValue(s.id, /^Glass Type/),
              [rowValue(s.id, /^Profile/), rowValue(s.id, /^Partition Board/), rowValue(s.id, /^Configuration/)].filter((v) => v !== DASH).join(" · "),
              rowValue(s.id, /^Finish/),
              rowValue(s.id, /^Special/),
            ])}
          />
        </div>
      </section>

      <section id="hardware" className="scroll-mt-24 border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Hardware"
            title="Premium-grade, tested hardware on every system."
            intro="Hardware that undergoes strict testing, on robust materials, with single or multi-point locking where the opening calls for security. The locking type of each window and door system is below."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <DataTable
              caption="Locking by system"
              headers={["System", "Locking"]}
              rows={dwOpeningSystems.map((s) => [s.name, s.specs.lockingSystem ?? DASH])}
            />
            <div>
              <ul className="flex flex-wrap gap-2">
                {hardwarePoints.map((h) => (
                  <li key={h} className="text-[10px] uppercase tracking-[0.15em] font-sans border border-[#EBE8E2] bg-white px-3 py-1.5 text-[#121212]">
                    {h}
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs text-[#6B6B6B] font-light leading-relaxed">
                Smooth, silent sliding on rollers rated up to 500 kg on the Imperial Slim; the roller rating of each system is in the glass table above.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="finishes" className="scroll-mt-24 border-t border-[#EBE8E2] bg-[#121212] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            dark
            eyebrow="Finishes"
            title={
              <>
                Finished to the <span className="italic text-[#C5A059]">material palette.</span>
              </>
            }
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#2A2A2A]">
            {finishes.map((f) => (
              <div key={f.title} className="bg-[#121212] p-7">
                <h3 className="text-lg font-serif font-light text-white mb-3">{f.title}</h3>
                <p className="text-sm text-[#C4B9A8] font-light leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
          <Link
            to={`${DW_BASE}/resources#finish-chart`}
            className="mt-8 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] inline-flex items-center gap-1.5"
          >
            Request the finish chart <ArrowRight size={11} />
          </Link>
        </div>
      </section>

      <section id="configurations" className="scroll-mt-24 border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Opening Configurations"
            title="Configured to the opening."
            intro="Sliding, slide & fold, casement, fixed and combination configurations, with insect protection integrated where needed. The opening types catalogue draws 49 of them as elevations."
          />
          <DataTable
            caption="Configurations and typical applications"
            headers={["Configuration", "Application"]}
            rows={windowDoorTypologies.map((r) => [r.configuration, r.application])}
          />
          <div className="mt-12">
            <h3 className="text-lg font-serif font-light text-[#121212] mb-6">Opening types, drawn</h3>
            <OpeningTypes />
          </div>
          <a
            href="/resources/madio-opening-types-49-options.pdf"
            download
            className="mt-6 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] inline-flex items-center gap-1.5"
          >
            Download the opening types catalogue (PDF, 49 options) <ArrowRight size={11} />
          </a>
          {bifold?.panelConfigs && bifold.panelConfigs.length > 0 && (
            <div className="mt-8 bg-white border border-[#EBE8E2] p-6">
              <h3 className="text-sm font-serif font-light text-[#121212] mb-3">{bifold.name}: panel arrangements</h3>
              <div className="flex flex-wrap gap-2">
                {bifold.panelConfigs.map((c) => (
                  <span key={c} className="text-[10px] font-mono uppercase tracking-wider px-3 py-1.5 border border-[#EBE8E2] text-[#121212]">
                    {c}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <section id="mesh" className="scroll-mt-24 border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading
            eyebrow="Insect Mesh"
            title="Protection without compromising the view."
            intro="Mosquito-mesh shutters run on the third track of 3-track sliding frames, and casement windows and doors take an inner mesh shutter, so insect protection does not add visual bulk."
          />
          <DataTable
            caption="Insect mesh options by system"
            headers={["System", "Mesh Option"]}
            rows={dwSystems.filter((s) => s.specs.netOption).map((s) => [s.name, s.specs.netOption as string])}
          />
          <Link
            to={`${DW_BASE}/mosquito-mesh`}
            className="mt-8 text-[10px] uppercase tracking-[0.2em] font-sans font-medium text-[#C5A059] inline-flex items-center gap-1.5"
          >
            All mosquito mesh options <ArrowRight size={11} />
          </Link>
        </div>
      </section>

      <section id="standards" className="scroll-mt-24 border-t border-[#EBE8E2] py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <SectionHeading eyebrow="Performance Standards" title="The standards behind every system." />
          <DataTable
            caption="Performance standards"
            headers={["Standard", "Specification"]}
            rows={performanceStandards.map((r) => [r.standard, r.specification])}
          />
        </div>
      </section>

      <section id="aluminium" className="scroll-mt-24 border-t border-[#EBE8E2] bg-white py-20 px-6 md:px-12">
        <div className="max-w-7xl mx-auto space-y-12">
          <SectionHeading
            eyebrow="Why Aluminium"
            title="Aluminium, wood and UPVC compared."
            intro="Choosing the frame material is an architectural decision. Here is how aluminium, the core of every Madio system, compares."
          />
          <DataTable
            caption="Material comparison"
            headers={["Parameter", "Aluminium (Madio)", "Wood", "UPVC"]}
            rows={materialComparison.map((r) => [r.parameter, r.aluminium, r.wood, r.upvc])}
          />
          <DataTable
            caption="Advantages of aluminium"
            headers={["Advantage", "Description"]}
            rows={aluminiumAdvantages.map((r) => [r.advantage, r.description])}
          />
        </div>
      </section>

      <ConsultBand />
    </div>
  );
};
