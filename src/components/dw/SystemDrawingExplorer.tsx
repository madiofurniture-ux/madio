// "Compare the sliding systems": a technical, drawing-led explorer that
// replaced the illustrated SlidingDoorStudio (owner's feedback, Dec 2026).
// Every figure drawn comes from the system's catalogue data in
// doorsWindows.ts: the elevation is drawn in true proportion to the system's
// maximum shutter height and width, and the section to its track frame width
// and height. Plain SVG, no scenery, SSR-safe (renders closed without JS).
import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { dwSystems } from "../../data/doorsWindows";
import type { DWSystem } from "../../data/doorsWindows";
import { DW_BASE, dwWhatsAppLink } from "../../data/dwArchitect";

const GOLD = "#C5A059";
const LINE = "#EBE8E2";
const MUTED = "#8a8478";

const mm = (v?: string): number => {
  const n = parseFloat(String(v ?? "").replace(/[^\d.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

// ---------------- Elevation ----------------
const EW = 560;
const EH = 400;
const PAD = { l: 64, r: 24, t: 28, b: 56 };

function Elevation({ s, panels, open }: { s: DWSystem; panels: number; open: number }) {
  const shH = mm(s.specs.maxHeight) || 2400;
  const shW = mm(s.specs.maxWidth) || 1200;
  const interlock = mm(s.specs.interlock) || 20;
  const totalW = shW * panels;
  const k = Math.min((EW - PAD.l - PAD.r) / totalW, (EH - PAD.t - PAD.b) / shH);
  const w = totalW * k;
  const h = shH * k;
  const x0 = PAD.l + (EW - PAD.l - PAD.r - w) / 2;
  const y0 = PAD.t + (EH - PAD.t - PAD.b - h);
  const pw = w / panels;
  const frame = Math.max(3, Math.min(8, interlock * k * 2));
  // Panels stack towards the left as the opening clears; the leftmost is fixed.
  const offset = (i: number) => (i === 0 ? 0 : -open * i * (pw - frame));
  const tick = 6;
  return (
    <svg viewBox={`0 0 ${EW} ${EH}`} role="img" aria-label={`${s.name} front elevation, ${panels} panels, drawn to its maximum shutter size of ${s.specs.maxHeight} by ${s.specs.maxWidth}`} className="w-full h-auto">
      <defs>
        <pattern id="dwx-grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#ffffff" strokeOpacity="0.04" strokeWidth="1" />
        </pattern>
        <marker id="dwx-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 2 L 10 5 L 0 8 z" fill={GOLD} />
        </marker>
      </defs>
      <rect width={EW} height={EH} fill="url(#dwx-grid)" />
      {/* floor line */}
      <line x1={PAD.l - 30} x2={EW - 8} y1={y0 + h} y2={y0 + h} stroke={MUTED} strokeWidth="1" strokeDasharray="4 4" />
      {/* outer frame */}
      <rect x={x0} y={y0} width={w} height={h} fill="none" stroke={LINE} strokeWidth="1.5" />
      {/* panels */}
      {Array.from({ length: panels }).map((_, i) => {
        const px = x0 + i * pw + offset(i);
        return (
          <g key={i}>
            <rect x={px + frame / 2} y={y0 + frame / 2} width={pw - frame} height={h - frame} fill="#ffffff" fillOpacity="0.03" stroke={LINE} strokeWidth="1" />
            <rect x={px + frame * 1.5} y={y0 + frame * 1.5} width={Math.max(0, pw - frame * 3)} height={Math.max(0, h - frame * 3)} fill="none" stroke={LINE} strokeOpacity="0.35" strokeWidth="0.75" />
            {/* glass reflection hatch */}
            <line x1={px + pw * 0.25} y1={y0 + h * 0.18} x2={px + pw * 0.45} y2={y0 + h * 0.06} stroke={LINE} strokeOpacity="0.18" />
            <line x1={px + pw * 0.25} y1={y0 + h * 0.26} x2={px + pw * 0.6} y2={y0 + h * 0.06} stroke={LINE} strokeOpacity="0.12" />
            {/* handle */}
            {i > 0 && <line x1={px + frame * 2.2} x2={px + frame * 2.2} y1={y0 + h * 0.48} y2={y0 + h * 0.56} stroke={GOLD} strokeWidth="2" />}
          </g>
        );
      })}
      {/* height dimension */}
      <line x1={x0 - 26} x2={x0 - 26} y1={y0} y2={y0 + h} stroke={GOLD} strokeWidth="1" markerStart="url(#dwx-arrow)" markerEnd="url(#dwx-arrow)" />
      <line x1={x0 - 26 - tick} x2={x0 - 4} y1={y0} y2={y0} stroke={GOLD} strokeOpacity="0.5" />
      <text x={x0 - 34} y={y0 + h / 2} fill={GOLD} fontSize="11" fontFamily="sans-serif" textAnchor="middle" transform={`rotate(-90 ${x0 - 34} ${y0 + h / 2})`}>
        Shutter height up to {s.specs.maxHeight}
      </text>
      {/* width dimension (one shutter) */}
      <line x1={x0} x2={x0 + pw} y1={y0 + h + 22} y2={y0 + h + 22} stroke={GOLD} strokeWidth="1" markerStart="url(#dwx-arrow)" markerEnd="url(#dwx-arrow)" />
      <line x1={x0 + pw} x2={x0 + pw} y1={y0 + h + 4} y2={y0 + h + 28} stroke={GOLD} strokeOpacity="0.5" />
      <text x={x0 + pw / 2} y={y0 + h + 40} fill={GOLD} fontSize="11" fontFamily="sans-serif" textAnchor="middle">
        Shutter width up to {s.specs.maxWidth}
      </text>
    </svg>
  );
}

// ---------------- Section through the track frame ----------------
function Section({ s, tracks }: { s: DWSystem; tracks: number }) {
  const W = 260;
  const H = 150;
  const fw = mm(tracks === 3 ? s.specs.trackWidth?.threeTrack : s.specs.trackWidth?.twoTrack) || mm(s.specs.frameWidth);
  const fh = mm(s.specs.frameHeight);
  if (!fw || !fh) return null;
  const k = Math.min((W - 40) / fw, (H - 56) / fh);
  const w = fw * k;
  const h = fh * k;
  const x0 = (W - w) / 2;
  const y0 = 14;
  const ch = w / tracks;
  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Section through the track frame: ${fw} mm wide, ${fh} mm high`} className="w-full h-auto">
      <defs>
        <marker id="dwx-arrow-s" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 2 L 10 5 L 0 8 z" fill={GOLD} />
        </marker>
      </defs>
      <rect x={x0} y={y0} width={w} height={h} fill="#ffffff" fillOpacity="0.04" stroke={LINE} strokeWidth="1.25" />
      {Array.from({ length: tracks }).map((_, i) => (
        <g key={i}>
          <rect x={x0 + i * ch + ch * 0.28} y={y0 + h * 0.18} width={ch * 0.44} height={h * 0.82} fill="none" stroke={LINE} strokeOpacity="0.55" />
          <line x1={x0 + i * ch + ch / 2} x2={x0 + i * ch + ch / 2} y1={y0 + h * 0.18} y2={y0 + h} stroke={GOLD} strokeOpacity="0.45" strokeDasharray="2 2" />
        </g>
      ))}
      <line x1={x0} x2={x0 + w} y1={y0 + h + 16} y2={y0 + h + 16} stroke={GOLD} markerStart="url(#dwx-arrow-s)" markerEnd="url(#dwx-arrow-s)" />
      <text x={W / 2} y={y0 + h + 32} fill={GOLD} fontSize="9" fontFamily="sans-serif" textAnchor="middle">
        {s.specs.trackWidth ? `${tracks}-track frame` : "Track frame"} {fw} mm × {fh} mm high
      </text>
    </svg>
  );
}

export const SystemDrawingExplorer: React.FC = () => {
  const systems = useMemo(() => dwSystems.filter((s) => s.family === "sliding-folding" && s.id !== "bifold" && !!s.specs.interlock), []);
  const [systemId, setSystemId] = useState(systems[0]?.id ?? "");
  const s = systems.find((x) => x.id === systemId) ?? systems[0];
  const hasThree = !!s?.specs.trackWidth?.threeTrack;
  const [tracks, setTracks] = useState(2);
  const t = hasThree ? tracks : 2;
  const [open, setOpen] = useState(0);
  if (!s) return null;

  const rows = s.specRows;
  return (
    <section className="bg-[#121212] border-t border-white/5 py-20 px-6 md:px-12" aria-labelledby="dwx-title">
      <div className="max-w-7xl mx-auto">
        <div className="max-w-2xl mb-10">
          <span className="text-[10px] tracking-[0.3em] uppercase font-sans font-medium block mb-4" style={{ color: GOLD }}>
            System Explorer
          </span>
          <h2 id="dwx-title" className="text-3xl md:text-4xl font-serif font-light text-white leading-tight">
            Each sliding system, <span className="italic" style={{ color: GOLD }}>drawn to its limits.</span>
          </h2>
          <p className="mt-4 text-sm text-[#C4B9A8] font-light leading-relaxed">
            Pick a system to see its largest shutter in true proportion, a section through its track frame and its full specification.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label="Sliding system">
          {systems.map((x) => (
            <button
              key={x.id}
              type="button"
              aria-pressed={x.id === s.id}
              onClick={() => { setSystemId(x.id); setOpen(0); }}
              className={`px-4 py-2 text-[11px] tracking-wide font-sans border transition-colors ${x.id === s.id ? "border-[#C5A059] text-[#121212] bg-[#C5A059]" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}
            >
              {x.name.replace(/^Madio\s+/, "")}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="border border-white/10 bg-[#161616] p-4 md:p-6">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8]">Front elevation</span>
                <span className="text-[10px] uppercase tracking-[0.25em] font-sans" style={{ color: GOLD }}>{s.specs.interlock} interlock</span>
              </div>
              <Elevation s={s} panels={t} open={open} />
              <div className="mt-4 flex items-center gap-4">
                <label htmlFor="dwx-open" className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8] shrink-0">Open</label>
                <input id="dwx-open" type="range" min={0} max={100} value={Math.round(open * 100)} onChange={(e) => setOpen(Number(e.target.value) / 100)} className="w-full accent-[#C5A059]" />
              </div>
            </div>
            <p className="mt-3 text-[11px] text-[#8a8478] font-light leading-relaxed">
              Drawn in proportion to the catalogue's maximum shutter size. Final panel sizes, track count and stacking are set after site measurement. Profile drawings and CAD files are available on request.
            </p>
          </div>

          <div className="lg:col-span-5">
            <h3 className="text-xl font-serif font-light text-white">{s.name}</h3>
            <p className="text-[12px] text-[#C4B9A8] font-light mt-1">{s.tagline}</p>

            {hasThree && (
              <div className="mt-5 flex gap-2" role="group" aria-label="Tracks">
                {[2, 3].map((n) => (
                  <button key={n} type="button" aria-pressed={t === n} onClick={() => setTracks(n)}
                    className={`px-4 py-1.5 text-[11px] font-sans border transition-colors ${t === n ? "border-[#C5A059] text-white" : "border-[#3a3a3a] text-[#EBE8E2] hover:border-[#C5A059]"}`}>
                    {n}-track
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5 border border-white/10 bg-[#161616] p-4">
              <span className="text-[10px] uppercase tracking-[0.25em] font-sans text-[#C4B9A8]">Section</span>
              <Section s={s} tracks={t} />
            </div>

            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {rows.map((r) => (
                <div key={r.label} className="flex justify-between gap-4 py-2.5">
                  <dt className="text-[11px] uppercase tracking-[0.12em] font-sans text-[#8a8478]">{r.label}</dt>
                  <dd className="text-[13px] font-sans text-white text-right">{r.value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <Link to={`${DW_BASE}/${s.id}`} className="px-7 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium bg-[#C5A059] text-white hover:bg-white hover:text-[#121212] transition-colors text-center inline-flex items-center justify-center gap-2">
                Full specification <ArrowRight size={12} />
              </Link>
              <a href={dwWhatsAppLink(`Hello Madio Doors and Windows, I'd like to discuss the ${s.name}.`)} target="_blank" rel="noopener noreferrer"
                className="px-7 py-3 text-[10px] uppercase tracking-[0.25em] font-sans font-medium border border-white/60 text-white hover:bg-white hover:text-[#121212] transition-colors text-center">
                Discuss on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
