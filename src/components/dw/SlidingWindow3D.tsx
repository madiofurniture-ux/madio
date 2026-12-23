// "See it open": a realistic, interactive 3D sliding window in a room,
// looking out over MADIO's own terrace installation. Drag to look around,
// slide it open, switch the system, the track count and the finish. The
// profiles are built from each system's catalogue sizes (track frame width
// and height, interlock sightline, glass), so a slimmer system looks slimmer.
// three.js is loaded only in the browser, and only when the section nears
// the screen; until then (and under SSR / without WebGL) the real photo shows.
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Move3d } from "lucide-react";
import { dwSystems } from "../../data/doorsWindows";
import type { DWSystem } from "../../data/doorsWindows";
import { DW_BASE, dwWhatsAppLink } from "../../data/dwArchitect";
import backdropUrl from "../../assets/doors-windows/terrace-view.jpg";
import posterUrl from "../../assets/dw2026/project-luxury-residence-sliding-2.webp";
import type { SceneSpec, SlidingScene } from "./slidingScene";

const GOLD = "#C5A059";

// Example finishes. The catalogue offers "a wide range of colour options";
// these are common picks, shown as examples only.
const FINISHES = [
  { id: "black", label: "Matte black", hex: "#222326" },
  { id: "bronze", label: "Bronze", hex: "#5a4636" },
  { id: "champagne", label: "Champagne", hex: "#b9a37f" },
  { id: "silver", label: "Silver", hex: "#a9acb0" },
  { id: "white", label: "White", hex: "#ecebe8" },
] as const;

const mm = (v?: string) => {
  const n = parseFloat(String(v ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
const minGlass = (v?: string) => {
  const n = parseFloat(String(v ?? "").split(/[–-]/)[0].replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 10;
};

function specFor(s: DWSystem, tracks: number, finish: string): SceneSpec {
  const maxH = mm(s.specs.maxHeight) || 2700;
  const isWindow = maxH < 2500;
  const depth = mm(tracks === 3 ? s.specs.trackWidth?.threeTrack : s.specs.trackWidth?.twoTrack) || mm(s.specs.frameWidth) || 120;
  return {
    tracks,
    frameDepthMm: depth,
    frameFaceMm: mm(s.specs.frameHeight) || 40,
    interlockMm: mm(s.specs.interlock) || 20,
    glassMm: minGlass(s.specs.glassThickness),
    // A typical living-room door, or a window at sill height for systems
    // whose largest shutter is window-sized; never bigger than allowed.
    openingHeightM: isWindow ? Math.min(1.5, maxH / 1000) : Math.min(2.7, maxH / 1000),
    sillM: isWindow ? 0.9 : 0,
    panelWidthM: Math.min(tracks === 3 ? 1.15 : 1.5, (mm(s.specs.maxWidth) || 1500) / 1000),
    finish,
  };
}

export const SlidingWindow3D: React.FC = () => {
  const systems = useMemo(() => dwSystems.filter((s) => s.family === "sliding-folding" && s.id !== "bifold" && !!s.specs.interlock), []);
  const [systemId, setSystemId] = useState(systems[0]?.id ?? "");
  const [finishId, setFinishId] = useState<(typeof FINISHES)[number]["id"]>("black");
  const [tracksPick, setTracksPick] = useState(2);
  const [open, setOpen] = useState(0.4);
  const [state, setState] = useState<"poster" | "loading" | "ready" | "failed">("poster");
  const s = systems.find((x) => x.id === systemId) ?? systems[0];
  const tracks = s?.specs.trackWidth?.threeTrack ? tracksPick : 2;
  const finish = FINISHES.find((f) => f.id === finishId)!;

  const sectionRef = useRef<HTMLElement>(null);
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<SlidingScene | null>(null);
  const sceneSpec = useMemo(() => (s ? specFor(s, tracks, finish.hex) : null), [s, tracks, finish.hex]);
  const specRef = useRef<SceneSpec | null>(sceneSpec);
  useEffect(() => {
    specRef.current = sceneSpec;
  }, [sceneSpec]);

  // Start loading three.js when the section is near the screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) {
        let ok = false;
        try {
          const c = document.createElement("canvas");
          ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
        } catch {
          ok = false;
        }
        setState((st) => (st === "poster" ? (ok ? "loading" : "failed") : st));
        io.disconnect();
      }
    }, { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (state !== "loading" || !mountRef.current || !specRef.current) return;
    let cancelled = false;
    import("./slidingScene")
      .then(({ createSlidingScene }) => {
        if (cancelled || !mountRef.current || !specRef.current) return;
        sceneRef.current = createSlidingScene(mountRef.current, backdropUrl, specRef.current);
        setState("ready");
      })
      .catch(() => !cancelled && setState("failed"));
    return () => {
      cancelled = true;
    };
  }, [state]);

  useEffect(() => () => sceneRef.current?.dispose(), []);

  useEffect(() => {
    if (sceneRef.current && sceneSpec) sceneRef.current.update(sceneSpec);
  }, [sceneSpec, state]);

  useEffect(() => {
    sceneRef.current?.setOpen(open);
  }, [open, state]);

  if (!s) return null;

  return (
    <section ref={sectionRef} className="bg-[#121212] border-t border-white/5 py-20 px-6 md:px-12" aria-labelledby="dw3d-title">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-8">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: GOLD }}>
            See It Open
          </span>
          <h2 id="dw3d-title" className="text-3xl md:text-4xl font-serif font-light text-white leading-tight">
            A real sliding window, <span className="italic" style={{ color: GOLD }}>built to each system's profile.</span>
          </h2>
          <p className="mt-4 text-sm text-[#C4B9A8] font-light leading-relaxed">
            Drag to look around, slide it open and switch systems. The frame depth, frame face and interlock change with each system's catalogue sizes. The view outside is a MADIO installation in Hyderabad.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="group" aria-label="Sliding system">
          {systems.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === s.id}
              onClick={() => setSystemId(x.id)}
              className={`px-4 py-2 text-[11px] tracking-wide font-sans border transition-colors ${x.id === s.id ? "border-[#C5A059] text-[#121212] bg-[#C5A059]" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
            >
              {x.name.replace(/^Madio\s+/, "")}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8">
            <div className="relative w-full aspect-[4/3] md:aspect-[16/10] bg-[#1a1a1a] overflow-hidden border border-white/10">
              {state !== "ready" && (
                <img src={posterUrl} alt="MADIO slim sliding system installed across a living room opening onto a terrace in Hyderabad" className="absolute inset-0 w-full h-full object-cover" loading="lazy" />
              )}
              <div ref={mountRef} className={`absolute inset-0 ${state === "ready" ? "" : "pointer-events-none opacity-0"}`} />
              {state === "loading" && (
                <span className="absolute bottom-3 left-3 text-[10px] uppercase tracking-[0.25em] bg-black/60 text-white px-3 py-1.5">Loading the 3D view…</span>
              )}
              {state === "ready" && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.25em] bg-black/55 text-white px-3 py-1.5 pointer-events-none">
                  <Move3d size={12} /> Drag to look around
                </span>
              )}
            </div>
            <div className="mt-4 flex items-center gap-4">
              <label htmlFor="dw3d-open" className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] shrink-0">Open</label>
              <input id="dw3d-open" type="range" min={0} max={100} value={Math.round(open * 100)} onChange={(e) => setOpen(Number(e.target.value) / 100)} className="w-full accent-[#C5A059]" disabled={state !== "ready"} />
              <button type="button" onClick={() => setOpen(open > 0.5 ? 0 : 1)} disabled={state !== "ready"}
                className="shrink-0 px-5 py-2 text-[10px] uppercase tracking-[0.25em] font-sans border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-[#121212] transition-colors disabled:opacity-40">
                {open > 0.5 ? "Close" : "Open"}
              </button>
            </div>
            <p className="mt-3 text-[11px] text-[#8a8478] font-light leading-relaxed">
              A guide to how each system looks and moves. Panel sizes, track count and stacking are confirmed after site measurement.
            </p>
          </div>

          <div className="lg:col-span-4">
            <h3 className="text-xl font-serif font-light text-white">{s.name}</h3>
            <p className="text-[12px] text-[#C4B9A8] font-light mt-1">{s.tagline}</p>

            {s.specs.trackWidth?.threeTrack && (
              <div className="mt-5" role="group" aria-label="Tracks">
                <span className="block text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">Tracks</span>
                <div className="flex gap-2">
                  {[2, 3].map((n) => (
                    <button key={n} type="button" aria-pressed={tracks === n} onClick={() => setTracksPick(n)}
                      className={`px-4 py-1.5 text-[11px] font-sans border transition-colors ${tracks === n ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}>
                      {n}-track
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5" role="group" aria-label="Frame finish">
              <span className="block text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">Finish</span>
              <div className="flex flex-wrap gap-2">
                {FINISHES.map((f) => (
                  <button key={f.id} type="button" aria-pressed={f.id === finishId} onClick={() => setFinishId(f.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 text-[11px] font-sans border transition-colors ${f.id === finishId ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}>
                    <span aria-hidden="true" className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: f.hex }} />
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-[#8a8478] font-light">Examples from a wide range of colour options.</p>
            </div>

            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {s.specRows.map((r) => (
                <div key={r.label} className="flex justify-between gap-4 py-2">
                  <dt className="text-[10px] uppercase tracking-[0.12em] font-sans text-[#8a8478]">{r.label}</dt>
                  <dd className="text-[12px] font-sans text-white text-right">{r.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 flex flex-col gap-3">
              <Link to={`${DW_BASE}/${s.id}`} className="px-6 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-colors text-center inline-flex items-center justify-center gap-2">
                Full specification <ArrowRight size={12} />
              </Link>
              <a href={dwWhatsAppLink(`Hello Madio Doors and Windows, I'd like to discuss the ${s.name}.`)} target="_blank" rel="noopener noreferrer"
                className="px-6 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium border border-white/60 text-white hover:bg-white hover:text-[#121212] transition-colors text-center">
                Discuss on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
