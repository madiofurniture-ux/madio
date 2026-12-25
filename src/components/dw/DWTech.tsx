// Technical blocks for the Doors & Windows pages: size drawings to scale,
// frame envelopes, the glass weight check, the system finder and the
// specification clause. Every figure is read from src/data/doorsWindows.ts;
// glass weight is arithmetic (2.5 kg per m² for each mm of glass).
import React, { useId, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { dwOpeningSystems, type DWSystem } from "../../data/doorsWindows";
import { DW_BASE } from "../../data/dwNav";

const num = (v: string | undefined) => (v ? parseFloat(v.replace(/,/g, "")) || undefined : undefined);
/** Last number in a value: "12 – 32 mm" → 32, "Up to 500 kg" → 500. */
const lastNum = (v: string | undefined) => {
  const all = v?.match(/\d+(?:\.\d+)?/g);
  return all ? Number(all[all.length - 1]) : undefined;
};
const firstNum = (v: string | undefined) => {
  const m = v?.match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : undefined;
};
const shortName = (s: DWSystem) => s.name.replace(/^Madio /, "");

export const GLASS_KG = 2.5;

/* -------------------------------------------------- figure, for scale */

const Person: React.FC<{ x: number; base: number; k: number }> = ({ x, base, k }) => {
  // 1700 mm tall, drawn from the floor up. k = drawing units per mm.
  const h = 1700 * k;
  return (
    <g fill="#8A8172" stroke="none" aria-hidden="true">
      <circle cx={x} cy={base - h * 0.93} r={h * 0.066} />
      <path
        d={`M${x - h * 0.115} ${base - h * 0.8} q${h * 0.115} ${-h * 0.06} ${h * 0.23} 0 l${h * 0.02} ${h * 0.34} h${-h * 0.055} l${-h * 0.015} ${h * 0.46} h${-h * 0.055} l${-h * 0.01} ${-h * 0.42} l${-h * 0.01} ${h * 0.42} h${-h * 0.055} l${-h * 0.015} ${-h * 0.46} h${-h * 0.055} Z`}
      />
    </g>
  );
};

/* ------------------------------------------- largest shutter, to scale */

export const ShutterDrawing: React.FC<{ system: DWSystem }> = ({ system }) => {
  const hh = num(system.specs.maxHeight);
  const ww = num(system.specs.maxWidth);
  if (!hh || !ww) return null;
  const casement = system.family === "casement";
  const k = 0.05; // 1 mm = 0.05 units
  const H = Math.max(hh, 2100) * k + 62;
  const base = H - 34;
  const x = 150;
  const w = ww * k;
  const h = hh * k;
  const VW = x + w + 62;
  const metre = 1000 * k;
  return (
    <figure>
      <svg
        viewBox={`0 0 ${VW} ${H}`}
        role="img"
        aria-label={`Largest ${shortName(system)} shutter, ${hh} mm high by ${ww} mm wide, drawn to scale beside a person 1.7 m tall`}
        className="w-full h-auto max-h-[460px]"
        fontFamily="Inter, sans-serif"
      >
        {Array.from({ length: Math.floor((base - 8) / metre) }, (_, i) => (
          <g key={i}>
            <line x1="0" x2={VW} y1={base - (i + 1) * metre} y2={base - (i + 1) * metre} stroke="#121212" strokeOpacity="0.1" strokeWidth="0.7" />
            <text x="2" y={base - (i + 1) * metre - 3} fontSize="9" fill="#6B6B6B">{i + 1} m</text>
          </g>
        ))}
        <line x1="0" x2={VW} y1={base} y2={base} stroke="#121212" strokeWidth="1.2" />
        <Person x={70} base={base} k={k} />
        <rect x={x} y={base - h} width={w} height={h} fill="#C9D8DB" fillOpacity="0.55" stroke="#121212" strokeWidth="2" />
        <path d={`M${x + w * 0.18} ${base - h * 0.62} L${x + w * 0.5} ${base - h * 0.86} M${x + w * 0.18} ${base - h * 0.52} L${x + w * 0.66} ${base - h * 0.88}`} stroke="#fff" strokeWidth="1.6" />
        {casement ? (
          <path d={`M${x + w - 3} ${base - h + 3} L${x + 3} ${base - h / 2} L${x + w - 3} ${base - 3}`} fill="none" stroke="#121212" strokeWidth="0.8" strokeDasharray="5 4" />
        ) : (
          <path d={`M${x + w * 0.3} ${base - h * 0.3} H${x + w * 0.7} m-7 -4 l7 4 l-7 4`} fill="none" stroke="#121212" strokeWidth="1" />
        )}
        <path d={`M${x + w + 16} ${base - h} V${base} m-5 0 h10 m-10 ${-h} h10`} stroke="#121212" strokeWidth="0.8" fill="none" />
        <text transform={`translate(${x + w + 30} ${base - h / 2}) rotate(-90)`} textAnchor="middle" fontSize="12" fill="#121212">{hh} mm</text>
        <path d={`M${x} ${base + 12} H${x + w} m0 -4 v8 m${-w} -8 v8`} stroke="#121212" strokeWidth="0.8" fill="none" />
        <text x={x + w / 2} y={base + 28} textAnchor="middle" fontSize="12" fill="#121212">{ww} mm</text>
      </svg>
      <figcaption className="mt-3 text-xs text-[#6B6B6B] leading-relaxed">
        Largest single {system.id === "bifold" ? "panel" : "shutter"}, to scale with a person 1.7 m tall.
        {system.specs.loadCapacity ? " Full height and full width are not always reached together: glass weight decides." : ""}
      </figcaption>
    </figure>
  );
};

/* ------------------------------------------------- the range, to scale */

export const RangeToScale: React.FC<{ dark?: boolean }> = ({ dark }) => {
  const list = dwOpeningSystems.filter((s) => num(s.specs.maxHeight) && num(s.specs.maxWidth));
  const unique = list.filter((s) => !/concealed/.test(s.id));
  const k = 0.05;
  const gap = 26;
  const base = 6000 * k + 24;
  let x = 96;
  const items = unique.map((s) => {
    const w = num(s.specs.maxWidth)! * k;
    const at = x;
    x += Math.max(w, 24 + shortName(s).length * 6.4) + gap;
    return { s, w, h: num(s.specs.maxHeight)! * k, x: at };
  });
  const VW = x;
  const ink = dark ? "#EBE8E2" : "#121212";
  return (
    <figure>
      <div className="overflow-x-auto pb-2">
        <svg
          viewBox={`0 0 ${VW} ${base + 46}`}
          role="img"
          aria-label={`Largest shutters of ${unique.length} Madio systems drawn to one scale: ${unique.map((s) => `${shortName(s)} ${s.specs.maxHeight} by ${s.specs.maxWidth}`).join("; ")}`}
          className="w-full min-w-[860px] h-auto"
          fontFamily="Inter, sans-serif"
        >
          {[1, 2, 3, 4, 5, 6].map((m) => (
            <g key={m}>
              <line x1="26" x2={VW} y1={base - m * 1000 * k} y2={base - m * 1000 * k} stroke={ink} strokeOpacity="0.14" strokeWidth="0.8" />
              <text x="0" y={base - m * 1000 * k + 4} fontSize="11" fill={ink} fillOpacity="0.65">{m} m</text>
            </g>
          ))}
          <line x1="26" x2={VW} y1={base} y2={base} stroke={ink} strokeWidth="1.4" />
          <Person x={56} base={base} k={k} />
          {items.map(({ s, w, h, x: at }) => (
            <g key={s.id}>
              <rect x={at} y={base - h} width={w} height={h} fill="#C5A059" fillOpacity={dark ? 0.16 : 0.12} stroke={dark ? "#C5A059" : "#121212"} strokeWidth="1.6" />
              <text x={at} y={base + 18} fontSize="12.5" fill={ink}>{shortName(s)}</text>
              <text x={at} y={base + 34} fontSize="11" fill={ink} fillOpacity="0.65">
                {(num(s.specs.maxHeight)! / 1000).toFixed(1)} × {(num(s.specs.maxWidth)! / 1000).toFixed(2).replace(/0$/, "")} m
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className={`mt-3 text-xs leading-relaxed ${dark ? "text-[#C4B9A8]" : "text-[#6B6B6B]"}`}>
        Largest single shutter of each system, height by width, drawn to one scale. The two concealed Imperial Slim versions match the standard one.
      </figcaption>
    </figure>
  );
};

/* --------------------------------------------- frame envelope, to scale */

export const FrameEnvelope: React.FC<{ system: DWSystem }> = ({ system }) => {
  const uid = useId().replace(/:/g, "");
  const two = num(system.specs.trackWidth?.twoTrack);
  const three = num(system.specs.trackWidth?.threeTrack);
  const single = num(system.specs.frameWidth);
  const fh = num(system.specs.frameHeight);
  const interlock = num(system.specs.interlock);
  const frames = [
    two && { label: "2-track frame", w: two },
    three && { label: "3-track frame", w: three },
    single && { label: system.family === "casement" ? "Frame" : "Track frame", w: single },
  ].filter(Boolean) as { label: string; w: number }[];
  if (!frames.length || !fh) return null;
  const k = 1.5;
  const max = Math.max(...frames.map((f) => f.w));
  const rowH = fh * k + 52;
  const VW = Math.max(max * k + 96, 330);
  const H = frames.length * rowH + (interlock ? 70 : 6);
  return (
    <figure>
      <svg viewBox={`0 0 ${VW} ${H}`} role="img" aria-label={`${shortName(system)} frame sizes to scale: ${frames.map((f) => `${f.label} ${f.w} by ${fh} mm`).join(", ")}${interlock ? `, interlock ${interlock} mm` : ""}`} className="w-full h-auto" fontFamily="Inter, sans-serif">
        <defs>
          <pattern id={uid} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="6" stroke="#121212" strokeOpacity="0.35" strokeWidth="1" />
          </pattern>
        </defs>
        {frames.map((f, i) => {
          const y = i * rowH + 26;
          return (
            <g key={f.label}>
              <text x="0" y={y - 10} fontSize="11.5" fill="#121212">{f.label}</text>
              <rect x="0.8" y={y} width={f.w * k} height={fh * k} fill={`url(#${uid})`} stroke="#121212" strokeWidth="1.5" />
              <path d={`M0.8 ${y + fh * k + 9} h${f.w * k} m0 -4 v8 m${-f.w * k} -8 v8`} stroke="#121212" strokeWidth="0.8" fill="none" />
              <text x={(f.w * k) / 2} y={y + fh * k + 24} fontSize="11" textAnchor="middle" fill="#6B6B6B">{f.w} mm</text>
              <path d={`M${f.w * k + 11} ${y} v${fh * k} m-4 0 h8 m-8 ${-fh * k} h8`} stroke="#121212" strokeWidth="0.8" fill="none" />
              <text x={f.w * k + 20} y={y + (fh * k) / 2 + 4} fontSize="11" fill="#6B6B6B">{fh} mm</text>
            </g>
          );
        })}
        {interlock && (
          <g>
            <text x="0" y={frames.length * rowH + 14} fontSize="11.5" fill="#121212">Interlock, seen from the front</text>
            <rect x="0" y={frames.length * rowH + 24} width="92" height="34" fill="#C9D8DB" fillOpacity="0.55" />
            <rect x="92" y={frames.length * rowH + 24} width={interlock * k} height="34" fill="#C5A059" />
            <rect x={92 + interlock * k} y={frames.length * rowH + 24} width="92" height="34" fill="#C9D8DB" fillOpacity="0.55" />
            <text x={196 + interlock * k} y={frames.length * rowH + 45} fontSize="11" fill="#6B6B6B">{interlock} mm</text>
          </g>
        )}
      </svg>
      <figcaption className="mt-3 text-xs text-[#6B6B6B] leading-relaxed">
        Overall frame size to allow in the opening, to scale. Section drawings are sent for the systems on your project.
      </figcaption>
    </figure>
  );
};

/* ------------------------------------------------- partition, in plan */

export const PartitionPlan: React.FC<{ system: DWSystem }> = ({ system }) => {
  const depthRow = system.specRows.find((r) => /system depth/i.test(r.label));
  const profileRow = system.specRows.find((r) => /^profile$/i.test(r.label));
  const double = /double/i.test(system.tagline);
  const dims = profileRow?.value.match(/\d+/g)?.map(Number);
  const depth = depthRow ? num(depthRow.value)! : dims![1];
  const face = depthRow ? 45 : dims![0];
  const k = 1.7;
  const d = depth * k;
  const top = 34;
  const glass = 6 * k;
  const panes = double ? [top + d * 0.14, top + d * 0.86 - glass] : [top + d / 2 - glass / 2];
  return (
    <figure>
      <svg viewBox={`0 0 420 ${top + d + 30}`} role="img" aria-label={`${shortName(system)} in plan: ${depth} mm deep, ${double ? "two panes" : "one pane"} of toughened glass`} className="w-full h-auto" fontFamily="Inter, sans-serif">
        {panes.map((y) => (
          <rect key={y} x="0" y={y} width="340" height={glass} fill="#C9D8DB" stroke="#121212" strokeWidth="0.8" />
        ))}
        <rect x={150 - (face * k) / 2} y={top} width={face * k} height={d} fill="#E7DFCF" stroke="#121212" strokeWidth="1.5" />
        <path d={`M356 ${top} v${d} m-5 0 h10 m-10 ${-d} h10`} stroke="#121212" strokeWidth="0.8" fill="none" />
        <text x="368" y={top + d / 2 + 4} fontSize="12" fill="#121212">{depth} mm</text>
        <text x="0" y="16" fontSize="12" fill="#121212">{double ? "Two panes" : "One pane"}, {system.specs.glassThickness}</text>
      </svg>
      <figcaption className="mt-3 text-xs text-[#6B6B6B] leading-relaxed">
        Plan view, looking down. Depth to scale; the post is drawn simplified.
      </figcaption>
    </figure>
  );
};

/* --------------------------------------------------- glass weight check */

export const WeightCheck: React.FC<{ system: DWSystem }> = ({ system }) => {
  const cap = lastNum(system.specs.loadCapacity);
  const maxH = num(system.specs.maxHeight);
  const maxW = num(system.specs.maxWidth);
  const gMax = lastNum(system.specs.glassThickness);
  const [h, setH] = useState(() => Math.round(((maxH ?? 0) * 0.7) / 50) * 50);
  const [w, setW] = useState(() => Math.round(((maxW ?? 0) * 0.6) / 50) * 50);
  const [g, setG] = useState(() => Math.min(gMax ?? 12, Math.max(10, Math.round((firstNum(system.specs.glassThickness) ?? 6) * 0.6))));
  if (!cap || !maxH || !maxW || !gMax) return null;
  const kg = (h / 1000) * (w / 1000) * g * GLASS_KG;
  const pct = Math.min((kg / cap) * 100, 100);
  const state = kg <= cap * 0.85 ? "ok" : kg <= cap ? "near" : "over";
  const maxArea = cap / (g * GLASS_KG);
  const sliders: [string, number, (v: number) => void, number, number, number, string][] = [
    ["Shutter height", h, setH, 900, maxH, 50, "mm"],
    ["Shutter width", w, setW, 400, maxW, 50, "mm"],
    ["Glass, all panes added", g, setG, 5, gMax, 1, "mm"],
  ];
  return (
    <div className="border border-black/10 bg-white p-6 sm:p-8">
      <h3 className="text-xl font-serif font-light text-[#121212]">Check a shutter against the rollers</h3>
      <div className="mt-6 space-y-6">
        {sliders.map(([label, v, set, min, max, step, unit]) => (
          <label key={label} className="block">
            <span className="flex justify-between text-sm">
              <span className="text-[#6B6B6B]">{label}</span>
              <span className="text-[#121212] tabular-nums">{v} {unit}</span>
            </span>
            <input type="range" min={min} max={max} step={step} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[#C5A059]" />
          </label>
        ))}
      </div>
      <div className="mt-7 border-t border-black/10 pt-6" aria-live="polite">
        <p className="flex items-baseline justify-between gap-4">
          <span className="text-3xl font-serif font-light text-[#121212] lining-nums tabular-nums">{Math.round(kg)} kg</span>
          <span className="text-sm text-[#6B6B6B]">of {cap} kg roller rating</span>
        </p>
        <div className="mt-3 h-1.5 bg-black/10">
          <div className="h-full transition-[width]" style={{ width: `${pct}%`, backgroundColor: state === "over" ? "#A4412B" : "#C5A059" }} />
        </div>
        <p className={`mt-4 text-sm leading-relaxed ${state === "over" ? "text-[#A4412B]" : "text-[#121212]"}`}>
          {state === "ok" && "Within the roller rating."}
          {state === "near" && "Close to the rating once the frame is added. We would check this one with you."}
          {state === "over" && `Too heavy in this glass. At ${g} mm, keep the shutter under about ${maxArea.toFixed(1)} m², or add a panel.`}
        </p>
      </div>
      <p className="mt-4 text-xs text-[#6B6B6B] leading-relaxed">
        Glass only, at 2.5 kg per m² for each mm. For double glazing add the panes and leave out the gap. A guide for
        early design; wind load and the final size are checked at survey.
      </p>
    </div>
  );
};

/* -------------------------------------------------------- system finder */

type Kind = "sliding" | "folding" | "hinged";
const kindOf = (s: DWSystem): Kind => (s.id === "bifold" ? "folding" : s.family === "casement" ? "hinged" : "sliding");

export const SystemFinder: React.FC = () => {
  const [kind, setKind] = useState<Kind>("sliding");
  const [h, setH] = useState(2700);
  const [w, setW] = useState(1500);
  const [net, setNet] = useState(false);
  const fits = useMemo(
    () =>
      dwOpeningSystems
        .filter((s) => kindOf(s) === kind)
        .filter((s) => (num(s.specs.maxHeight) ?? 0) >= h && (num(s.specs.maxWidth) ?? 0) >= w)
        .filter((s) => !net || kind !== "sliding" || !!s.specs.netOption)
        .sort((a, b) => num(a.specs.maxHeight)! * num(a.specs.maxWidth)! - num(b.specs.maxHeight)! * num(b.specs.maxWidth)!),
    [kind, h, w, net]
  );
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 border border-black/10 bg-white">
      <div className="lg:col-span-5 p-6 sm:p-9 lg:border-r border-black/10">
        <h3 className="text-2xl font-serif font-light text-[#121212]">Which systems reach your size?</h3>
        <div className="mt-6 flex" role="group" aria-label="How it opens">
          {(["sliding", "folding", "hinged"] as const).map((k) => (
            <button
              key={k}
              type="button"
              aria-pressed={kind === k}
              onClick={() => setKind(k)}
              className={`flex-1 border px-3 py-3 text-sm capitalize -ml-px first:ml-0 transition-colors ${kind === k ? "bg-[#121212] text-white border-[#121212]" : "border-black/20 text-[#6B6B6B] hover:text-[#121212]"}`}
            >
              {k}
            </button>
          ))}
        </div>
        {(
          [
            ["Shutter height", h, setH, 900, 6000],
            [kind === "folding" ? "Panel width" : "Shutter width", w, setW, 400, 3500],
          ] as [string, number, (v: number) => void, number, number][]
        ).map(([label, v, set, min, max]) => (
          <label key={label} className="block mt-7">
            <span className="flex justify-between text-sm">
              <span className="text-[#6B6B6B]">{label}</span>
              <span className="text-[#121212] tabular-nums">{v} mm</span>
            </span>
            <input type="range" min={min} max={max} step={50} value={v} onChange={(e) => set(Number(e.target.value))} className="mt-2 w-full accent-[#C5A059]" />
          </label>
        ))}
        {kind === "sliding" && (
          <label className="mt-7 flex items-center gap-3 text-sm text-[#121212]">
            <input type="checkbox" checked={net} onChange={(e) => setNet(e.target.checked)} className="h-4 w-4 accent-[#C5A059]" />
            Needs a mosquito net
          </label>
        )}
      </div>
      <div className="lg:col-span-7 p-6 sm:p-9" aria-live="polite">
        {fits.length ? (
          <>
            <p className="text-sm text-[#6B6B6B]">
              {fits.length} {fits.length === 1 ? "system reaches" : "systems reach"} this size, smallest capacity first.
            </p>
            <ul className="mt-4 border-t border-black/15">
              {fits.map((s) => (
                <li key={s.id} className="border-b border-black/10">
                  <Link to={`${DW_BASE}/${s.id}`} className="group flex items-center justify-between gap-4 py-4">
                    <span>
                      <span className="block font-serif text-lg text-[#121212] group-hover:text-[#C5A059] transition-colors">{shortName(s)}</span>
                      <span className="block text-xs text-[#6B6B6B] mt-0.5">
                        {[
                          `to ${s.specs.maxHeight?.replace(" mm", "")} × ${s.specs.maxWidth}`,
                          s.specs.interlock && `${s.specs.interlock} interlock`,
                          s.specs.windLoad && `${s.specs.windLoad} wind load`,
                        ].filter(Boolean).join(", ")}
                      </span>
                    </span>
                    <ArrowRight size={16} className="shrink-0 text-[#C5A059] transition-transform group-hover:translate-x-1" />
                  </Link>
                </li>
              ))}
            </ul>
          </>
        ) : (
          <div className="h-full flex flex-col justify-center">
            <p className="font-serif text-2xl font-light text-[#121212]">No single {kind} shutter reaches this size.</p>
            <p className="mt-3 text-sm text-[#6B6B6B] leading-relaxed max-w-md">
              {kind === "folding"
                ? "Bi-fold panels are 500 to 900 mm wide and up to 3500 mm high. Use more panels to cover a wider opening."
                : "Split the opening into more shutters, or add a fixed pane above or beside. Send us the elevation and we will suggest the split."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* -------------------------------------------------- system rows (index) */

export const SystemRow: React.FC<{ system: DWSystem; thumb?: React.ReactNode }> = ({ system, thumb }) => {
  const facts: [string, string | undefined][] =
    system.family === "glass-partitions"
      ? [
          ["Depth or profile", system.specRows.find((r) => /depth|^profile$/i.test(r.label))?.value],
          ["Glazing", system.specRows.find((r) => /glazing/i.test(r.label))?.value],
          ["Glass", system.specs.glassThickness],
          ["Option", system.specRows.find((r) => /special|board/i.test(r.label))?.value],
        ]
      : [
          ["Largest shutter", system.specs.maxHeight && `${system.specs.maxHeight.replace(" mm", "")} × ${system.specs.maxWidth?.replace(" per panel", "")}`],
          ["Glass", system.specs.glassThickness],
          ["Interlock", system.specs.interlock],
          ["Wind load", system.specs.windLoad],
        ];
  return (
    <Link
      to={`${DW_BASE}/${system.id}`}
      className="group grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-center border-b border-black/10 py-6"
    >
      <span className="md:col-span-2 block aspect-[4/3] md:aspect-[5/4] overflow-hidden bg-white border border-black/10">{thumb}</span>
      <span className="md:col-span-4 block">
        <span className="block font-serif font-light text-2xl text-[#121212] group-hover:text-[#C5A059] transition-colors">{shortName(system)}</span>
        <span className="block text-sm text-[#6B6B6B] mt-1">{system.tagline}</span>
      </span>
      <span className="md:col-span-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {facts.map(([l, v]) => (
          <span key={l} className="block">
            <span className="block text-xs text-[#6B6B6B]">{l}</span>
            <span className="block text-sm text-[#121212] mt-1 leading-snug">{v ?? "Ask us"}</span>
          </span>
        ))}
      </span>
    </Link>
  );
};

/* ------------------------------------------------- specification clause */

/** Glass line of the clause: the range to choose in, the fixed pane, or an open bracket where no figure is published. */
function glassMakeUp(s: DWSystem): string {
  const glass = s.specs.glassThickness;
  if (!glass) return "[type and thickness, to be agreed with MADIO for the panel size]";
  if (/\d\s*[–-]\s*\d/.test(glass)) return "[type and thickness within the range above]";
  const double = s.specRows.some((r) => /glazing/i.test(r.label) && /double/i.test(r.value));
  return double ? `two panes, ${glass} each` : `one pane, ${glass}`;
}

export function dwSpecClause(s: DWSystem): string {
  const partition = s.family === "glass-partitions";
  return [
    `${s.name.toUpperCase()}: ${s.tagline.toLowerCase()}, by Madio Doors & Windows (MADIO), Hyderabad.`,
    `Opening reference: [W01]. Structural opening: [width] × [height] mm. Configuration: [number of panels and direction].`,
    ...s.specRows.filter((r) => !/warranty/i.test(r.label)).map((r) => `${r.label}: ${r.value}.`),
    ...(partition ? [] : ["Finish: powder coated, colour [to approved sample]."]),
    `Glass make-up: ${glassMakeUp(s)}.`,
    `Shop drawings: submitted for approval after site measurement and before production.`,
    `Installation: by MADIO's trained team, sealed, aligned and signed off after a quality check.`,
    `Warranty: ${s.specs.warranty}, recorded for the system at handover.`,
  ].join("\n");
}
