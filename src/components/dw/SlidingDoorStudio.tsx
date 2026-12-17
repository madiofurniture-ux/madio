// An interactive, drawn sliding door: pick a Madio sliding system, a frame
// finish, the glass and the number of panels, then slide it open with the
// handle, the button, or (on larger screens) by scrolling. Everything is
// plain SVG and CSS, with no 3D library, so it stays light on mobile. Under
// SSR and without JavaScript it renders as a closed door, which is the
// static fallback. The garden behind the glass is a generic drawing, not a
// photo of a site, and the door is a guide, not to scale.
import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { dwSystems } from "../../data/doorsWindows";
import { DW_BASE, dwWhatsAppLink } from "../../data/dwArchitect";

const GOLD = "#C5A059";

// Finishes the catalogue offers: any RAL colour in powder coat, anodised,
// and wood-grain. These five are common picks, shown as examples.
const FINISHES = [
  { id: "black", label: "Matte black", note: "Powder coat", frame: "#1d1d1f", edge: "#3a3a3d" },
  { id: "white", label: "Pure white", note: "Powder coat", frame: "#f2f1ee", edge: "#cfcdc8" },
  { id: "bronze", label: "Bronze", note: "Anodised", frame: "#5b4632", edge: "#7c6249" },
  { id: "natural", label: "Natural silver", note: "Anodised", frame: "#a7a9ac", edge: "#c9cbce" },
  { id: "wood", label: "Wood-grain", note: "Finish", frame: "#7a5434", edge: "#9a6f49" },
] as const;

const GLASS = [
  { id: "clear", label: "Clear", fill: "#dfeef3", opacity: 0.16 },
  { id: "frosted", label: "Frosted", fill: "#f4f6f6", opacity: 0.82 },
] as const;

const PANEL_COUNTS = [2, 3, 4] as const;

type FinishId = (typeof FINISHES)[number]["id"];
type GlassId = (typeof GLASS)[number]["id"];

// Drawing space.
const VW = 640;
const VH = 400;
const FR = { x: 40, y: 24, w: 560, h: 340 }; // outer frame
const BORDER = 14; // outer frame width
const OVERLAP = 10; // panels overlap at each interlock

const clamp = (n: number) => Math.min(1, Math.max(0, n));

export const SlidingDoorStudio: React.FC = () => {
  const slidingSystems = useMemo(
    () => dwSystems.filter((s) => s.family === "sliding-folding" && s.id !== "slidefold" && !!s.specs.interlock),
    [],
  );
  const [systemId, setSystemId] = useState(slidingSystems[0]?.id ?? "");
  const [finishId, setFinishId] = useState<FinishId>("black");
  const [glassId, setGlassId] = useState<GlassId>("clear");
  const [panels, setPanels] = useState<number>(3);
  const [open, setOpen] = useState(0); // 0 closed, 1 fully open
  const [smooth, setSmooth] = useState(false); // animate button presses only
  const [scrollBound, setScrollBound] = useState(false);
  const manual = useRef(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const system = slidingSystems.find((s) => s.id === systemId) ?? slidingSystems[0];
  const finish = FINISHES.find((f) => f.id === finishId)!;
  const glass = GLASS.find((g) => g.id === glassId)!;

  // Scroll drives the door on wider screens when motion is allowed, until the
  // visitor takes over with the handle or the button.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const wide = window.matchMedia("(min-width: 768px)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const onScroll = () => {
      if (manual.current || frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const el = wrapRef.current;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const travel = rect.height - window.innerHeight;
        if (travel <= 0) return;
        // Hold closed for the first 15% of the travel and fully open for the last 15%.
        const p = clamp(-rect.top / travel);
        setOpen(clamp((p - 0.15) / 0.7));
      });
    };
    const bind = () => {
      const on = wide.matches && !still.matches;
      setScrollBound(on);
      window.removeEventListener("scroll", onScroll);
      if (on) {
        window.addEventListener("scroll", onScroll, { passive: true });
        onScroll();
      }
    };
    bind();
    wide.addEventListener("change", bind);
    still.addEventListener("change", bind);
    return () => {
      window.removeEventListener("scroll", onScroll);
      wide.removeEventListener("change", bind);
      still.removeEventListener("change", bind);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const takeOver = useCallback(() => {
    manual.current = true;
  }, []);

  const onSlider = (e: React.ChangeEvent<HTMLInputElement>) => {
    takeOver();
    setSmooth(false);
    setOpen(Number(e.target.value) / 100);
  };

  const onToggle = () => {
    takeOver();
    setSmooth(true);
    setOpen((o) => (o > 0.5 ? 0 : 1));
  };

  // Panels: the left one stays fixed and the others slide left to stack
  // behind it, so with n panels about (n - 1) / n of the opening clears.
  const innerX = FR.x + BORDER;
  const innerW = FR.w - BORDER * 2;
  const innerY = FR.y + BORDER;
  const innerH = FR.h - BORDER * 2;
  const pw = (innerW + OVERLAP * (panels - 1)) / panels;
  const sash = 9;
  const clearPct = Math.round(((panels - 1) / panels) * 100);
  const state = open < 0.08 ? "Closed" : open > 0.92 ? "Fully open" : "Opening";

  const setup = `${system?.name ?? "Sliding system"}, ${finish.label.toLowerCase()} ${finish.note.toLowerCase()}, ${glass.label.toLowerCase()} glass, ${panels} panels`;

  return (
    <section
      ref={wrapRef}
      aria-labelledby="studio-title"
      className={`relative border-t border-[#2A2A2A] bg-[#121212] ${scrollBound ? "md:h-[220vh]" : ""}`}
    >
      <div className={`px-6 md:px-12 py-16 md:py-12 ${scrollBound ? "md:sticky md:top-0 md:min-h-screen md:flex md:items-center" : ""}`}>
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Drawing */}
          <figure className="lg:col-span-7 order-1">
            <div className="relative w-full bg-[#1a1a1a] border border-[#2A2A2A]">
              <svg viewBox={`0 0 ${VW} ${VH}`} role="img" aria-labelledby="studio-svg-title" className="w-full h-auto block">
                <title id="studio-svg-title">{`Drawn ${panels}-panel sliding door, ${state.toLowerCase()}, in ${finish.label.toLowerCase()} with ${glass.label.toLowerCase()} glass`}</title>
                <defs>
                  <linearGradient id="studio-sky" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#cfe0e6" />
                    <stop offset="0.6" stopColor="#eef0e6" />
                    <stop offset="1" stopColor="#e9e2cf" />
                  </linearGradient>
                  <clipPath id="studio-opening">
                    <rect x={innerX} y={innerY} width={innerW} height={innerH} />
                  </clipPath>
                </defs>

                {/* Wall */}
                <rect x="0" y="0" width={VW} height={VH} fill="#e8e3d8" />
                <rect x="0" y={FR.y + FR.h} width={VW} height={VH - FR.y - FR.h} fill="#d8d0c0" />

                {/* Generic garden beyond the glass */}
                <g clipPath="url(#studio-opening)">
                  <rect x={innerX} y={innerY} width={innerW} height={innerH} fill="url(#studio-sky)" />
                  <path d={`M${innerX} ${innerY + innerH * 0.62} Q ${innerX + innerW * 0.3} ${innerY + innerH * 0.5} ${innerX + innerW * 0.6} ${innerY + innerH * 0.6} T ${innerX + innerW} ${innerY + innerH * 0.56} V ${innerY + innerH} H ${innerX} Z`} fill="#a9b98f" />
                  <path d={`M${innerX} ${innerY + innerH * 0.74} Q ${innerX + innerW * 0.45} ${innerY + innerH * 0.66} ${innerX + innerW} ${innerY + innerH * 0.76} V ${innerY + innerH} H ${innerX} Z`} fill="#8ea476" />
                  <rect x={innerX} y={innerY + innerH * 0.86} width={innerW} height={innerH * 0.14} fill="#cfc4ad" />
                  <g transform={`translate(${innerX + innerW * 0.72} ${innerY + innerH * 0.3})`}>
                    <rect x="-4" y="40" width="8" height="70" fill="#6d5a45" />
                    <circle cx="0" cy="30" r="42" fill="#6f8a5c" />
                    <circle cx="-26" cy="48" r="26" fill="#7d9767" />
                    <circle cx="24" cy="50" r="24" fill="#7d9767" />
                  </g>
                  <g transform={`translate(${innerX + innerW * 0.18} ${innerY + innerH * 0.52})`}>
                    <circle cx="0" cy="20" r="22" fill="#7d9767" />
                    <circle cx="26" cy="26" r="16" fill="#8ea476" />
                  </g>
                </g>

                {/* Outer frame */}
                <rect x={FR.x} y={FR.y} width={FR.w} height={FR.h} fill="none" stroke={finish.frame} strokeWidth={BORDER * 2} />
                <rect x={FR.x - BORDER} y={FR.y - BORDER} width={FR.w + BORDER * 2} height={FR.h + BORDER * 2} fill="none" stroke={finish.edge} strokeWidth="1" />

                {/* Panels, drawn last-to-first so the fixed panel sits in front */}
                {Array.from({ length: panels }, (_, k) => panels - 1 - k).map((i) => {
                  const home = innerX + i * (pw - OVERLAP);
                  const shift = (home - innerX) * open;
                  return (
                    <g
                      key={i}
                      style={{
                        transform: `translateX(${-shift}px)`,
                        transition: smooth ? "transform 1.1s cubic-bezier(.65,0,.35,1)" : "none",
                      }}
                    >
                      <rect x={home} y={innerY} width={pw} height={innerH} fill={glass.fill} fillOpacity={glass.opacity} />
                      <rect x={home + sash / 2} y={innerY + sash / 2} width={pw - sash} height={innerH - sash} fill="none" stroke={finish.frame} strokeWidth={sash} />
                      <rect x={home} y={innerY} width={pw} height={innerH} fill="none" stroke={finish.edge} strokeWidth="1" />
                      {/* glass sheen */}
                      <path d={`M${home + pw * 0.18} ${innerY + 18} l ${pw * 0.22} 0 l -${pw * 0.3} ${innerH * 0.45} l -${pw * 0.12} 0 Z`} fill="#ffffff" opacity={glassId === "clear" ? 0.12 : 0.05} />
                      {i > 0 && <rect x={home + 14} y={innerY + innerH * 0.46} width="4" height="34" rx="2" fill={finish.edge} />}
                    </g>
                  );
                })}

                {/* Track line */}
                <line x1={FR.x} y1={FR.y + FR.h + BORDER + 1} x2={FR.x + FR.w} y2={FR.y + FR.h + BORDER + 1} stroke="#bfb6a3" strokeWidth="2" />
              </svg>
              <span className="absolute top-3 left-3 text-[9px] uppercase tracking-[0.25em] font-sans bg-[#121212]/80 text-[#EBE8E2] px-2 py-1">
                {state}
              </span>
            </div>
            <figcaption className="mt-3 text-[11px] text-[#8a8478] font-light">
              Drawn guide, not to scale. The garden is an illustration. Panel sizes, stacking and track count are set for each opening after site measurement.
            </figcaption>
          </figure>

          {/* Controls */}
          <div className="lg:col-span-5 order-2 text-white">
            <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: GOLD }}>
              Try a sliding system
            </span>
            <h2 id="studio-title" className="text-3xl md:text-4xl font-serif font-light leading-tight mb-4">
              Slide the wall away. <span className="italic font-normal text-[#C5A059]">Keep the view.</span>
            </h2>
            <p className="text-sm text-[#C4B9A8] font-light leading-relaxed mb-6">
              Pick a system, a finish, the glass and the number of panels, then open it.
              {scrollBound ? " Keep scrolling and the door opens on its own." : ""}
            </p>

            <div className="mb-5">
              <label htmlFor="studio-open" className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] block mb-2">
                How far open
              </label>
              <div className="flex items-center gap-4">
                <input
                  id="studio-open"
                  type="range"
                  min={0}
                  max={100}
                  value={Math.round(open * 100)}
                  onChange={onSlider}
                  className="flex-1 accent-[#C5A059]"
                />
                <button
                  type="button"
                  onClick={onToggle}
                  className="shrink-0 px-5 py-2 text-[10px] uppercase tracking-[0.25em] font-sans font-medium border border-[#C5A059] text-[#C5A059] hover:bg-[#C5A059] hover:text-white transition-colors"
                >
                  {open > 0.5 ? "Close" : "Open"}
                </button>
              </div>
            </div>

            <fieldset className="mb-5">
              <legend className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">System</legend>
              <div className="flex flex-wrap gap-2">
                {slidingSystems.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-pressed={s.id === system?.id}
                    onClick={() => setSystemId(s.id)}
                    className={`px-3 py-1.5 text-[11px] font-sans border transition-colors ${s.id === system?.id ? "border-[#C5A059] text-[#121212] bg-[#C5A059]" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
                  >
                    {s.name.replace(/^Madio\s+/, "")}
                  </button>
                ))}
              </div>
              {system && (
                <p className="mt-2 text-[11px] text-[#C4B9A8] font-light">
                  {system.specs.interlock} interlock · up to {system.specs.maxHeight} high ·{" "}
                  <Link to={`/doors-windows/${system.id}`} className="text-[#C5A059] hover:underline">
                    system details
                  </Link>
                </p>
              )}
            </fieldset>

            <fieldset className="mb-5">
              <legend className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">Frame finish</legend>
              <div className="flex flex-wrap gap-2">
                {FINISHES.map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    aria-pressed={f.id === finishId}
                    onClick={() => setFinishId(f.id)}
                    className={`flex items-center gap-2 px-3 py-1.5 text-[11px] font-sans border transition-colors ${f.id === finishId ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
                  >
                    <span aria-hidden="true" className="w-3 h-3 rounded-full border border-white/30" style={{ backgroundColor: f.frame }} />
                    {f.label}
                  </button>
                ))}
              </div>
              <p className="mt-2 text-[11px] text-[#8a8478] font-light">Examples only. Any RAL colour in powder coat, plus anodised and wood-grain finishes.</p>
            </fieldset>

            <div className="grid grid-cols-2 gap-5 mb-7">
              <fieldset>
                <legend className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">Glass</legend>
                <div className="flex gap-2">
                  {GLASS.map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      aria-pressed={g.id === glassId}
                      onClick={() => setGlassId(g.id)}
                      className={`px-3 py-1.5 text-[11px] font-sans border transition-colors ${g.id === glassId ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </fieldset>
              <fieldset>
                <legend className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] mb-2">Panels</legend>
                <div className="flex gap-2">
                  {PANEL_COUNTS.map((n) => (
                    <button
                      key={n}
                      type="button"
                      aria-pressed={n === panels}
                      onClick={() => setPanels(n)}
                      className={`w-9 py-1.5 text-[11px] font-sans border transition-colors ${n === panels ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </fieldset>
            </div>

            <p className="text-[12px] text-[#EBE8E2] font-light mb-6">
              With {panels} panels stacked to one side, about {clearPct}% of the opening clears.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                to={`${DW_BASE}/consultation?system=${encodeURIComponent(system?.id ?? "")}&setup=${encodeURIComponent(setup)}`}
                className="px-7 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-colors text-center inline-flex items-center justify-center gap-2"
              >
                Ask about this setup <ArrowRight size={12} />
              </Link>
              <a
                href={dwWhatsAppLink(`Hello Madio Doors and Windows, I'd like to discuss this setup: ${setup}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-7 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium border border-white/60 text-white hover:bg-white hover:text-[#121212] transition-colors text-center"
              >
                WhatsApp it to us
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
