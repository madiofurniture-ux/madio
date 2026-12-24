// A front view of each system, drawn to scale from its catalogue data: the
// frame face, the interlock or post width and the shutter sizes are the real
// ones, shown beside a person 1.7 m tall. It stands in until the installed
// system is photographed, and is always captioned as a drawing.
import React, { useId } from "react";
import type { DWSystem } from "../../data/doorsWindows";

interface Setup {
  panels: number;
  w: number; // one shutter, panel or bay, mm
  h: number;
  sill?: number;
}

// Example openings, each inside the largest size its system allows.
const SETUP: Record<string, Setup> = {
  "imperial-slim": { panels: 3, w: 2200, h: 3600 },
  "imperial-slim-concealed": { panels: 3, w: 2200, h: 3600 },
  "imperial-slim-side-concealed": { panels: 3, w: 2200, h: 3600 },
  "vista-slim": { panels: 3, w: 1900, h: 3200 },
  "elite-gulf": { panels: 2, w: 1900, h: 2900 },
  "ultra-slim": { panels: 2, w: 1700, h: 2700 },
  "retro-gulf": { panels: 2, w: 1500, h: 2400 },
  "eco-gulf": { panels: 2, w: 1000, h: 1500, sill: 900 },
  bifold: { panels: 4, w: 850, h: 2700 },
  "casement-door-50": { panels: 2, w: 1000, h: 2300 },
  "casement-window-40": { panels: 2, w: 650, h: 1400, sill: 900 },
};
const setupFor = (s: DWSystem): Setup => SETUP[s.id] ?? { panels: 4, w: 1000, h: 2700 };

const mm = (v?: string) => (v ? parseFloat(v) || 0 : 0);
const COUNT = ["", "One", "Two", "Three", "Four"];

export function elevationCaption(s: DWSystem): string {
  const { panels, w, h } = setupFor(s);
  const partition = s.family === "glass-partitions";
  const unit = partition ? "bays" : s.id === "bifold" ? "panels" : "shutters";
  const interlock = s.specs.interlock ? `, with the ${s.specs.interlock} interlock` : "";
  return `Drawing, to scale: ${COUNT[panels].toLowerCase()} ${unit} of ${w} × ${h} mm${interlock}. ${s.id.includes("concealed") ? "The dashed line is the frame hidden in the wall." : "Sizes are an example."}`;
}

export const SystemElevation: React.FC<{ system: DWSystem; className?: string; thumb?: boolean }> = ({ system: s, className = "", thumb }) => {
  const id = useId().replace(/:/g, "");
  const { panels, w, h, sill = 0 } = setupFor(s);
  const partition = s.family === "glass-partitions";
  const casement = s.family === "casement";
  const bifold = s.id === "bifold";
  const allHidden = s.id === "imperial-slim-concealed";
  const sideHidden = s.id === "imperial-slim-side-concealed";
  const profile = s.specRows.find((r) => /^profile$/i.test(r.label))?.value.match(/\d+/g)?.map(Number);

  const face = partition ? (profile ? profile[0] : 45) : mm(s.specs.frameHeight) || 50;
  const meet = partition ? face : s.specs.interlock ? mm(s.specs.interlock) : bifold ? 70 : 90;
  const run = panels * w;

  const margin = thumb ? 900 : 1700;
  const W = Math.max(run + margin * 2, ((h + sill + (thumb ? 700 : 1100)) * 4) / 3);
  const H = (W * 3) / 4;
  const floor = H * 0.88;
  const x = thumb ? (W - run) / 2 : (W - run) / 2 + 380;
  const y = floor - sill - h;
  const horizon = floor - 1250;
  const frame = "#25262A";
  const line = W / 520;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${s.name}, front view. ${elevationCaption(s)}`} preserveAspectRatio="xMidYMid slice" className={className}>
      <defs>
        <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={partition ? "#EFE9DD" : "#C6D6DB"} />
          <stop offset="1" stopColor={partition ? "#DDD3C1" : "#F1ECDF"} />
        </linearGradient>
        <linearGradient id={`${id}w`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#E9E3D7" />
          <stop offset="1" stopColor="#DCD4C4" />
        </linearGradient>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity="0.42" />
          <stop offset="0.45" stopColor="#fff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#9FB4B8" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F5EFE1" stopOpacity="0.75" />
          <stop offset="1" stopColor="#F5EFE1" stopOpacity="0" />
        </linearGradient>
        <clipPath id={`${id}c`}>
          <rect x={x} y={y} width={run} height={h} />
        </clipPath>
      </defs>

      <rect width={W} height={H} fill={`url(#${id}w)`} />
      <rect y={floor} width={W} height={H - floor} fill="#BDB2A0" />

      {/* what is seen through the glass */}
      <g clipPath={`url(#${id}c)`}>
        <rect x={x} y={y} width={run} height={h} fill={`url(#${id}s)`} />
        {partition ? (
          <>
            <rect x={x} y={floor - 420} width={run} height={420} fill="#C8BCA6" />
            <rect x={x + run * 0.22} y={floor - 750} width={run * 0.5} height={45} fill="#7E6E58" />
            <rect x={x + run * 0.25} y={floor - 705} width={50} height={705} fill="#7E6E58" />
            <rect x={x + run * 0.68} y={floor - 705} width={50} height={705} fill="#7E6E58" />
            <rect x={x + run * 0.3} y={floor - 1900} width={run * 0.34} height={680} fill="#CDBFA5" />
          </>
        ) : (
          <>
            <path d={`M${x} ${horizon} q${run * 0.2} -420 ${run * 0.42} -120 t${run * 0.58} -160 V${floor} H${x} Z`} fill="#A7B3A2" />
            <path d={`M${x} ${horizon + 260} q${run * 0.3} -240 ${run * 0.55} -20 t${run * 0.45} -120 V${floor} H${x} Z`} fill="#82917C" />
            <rect x={x} y={floor - 420} width={run} height={420} fill="#CFC5B1" />
            <rect x={x} y={floor - 440} width={run} height={28} fill="#A99D87" />
          </>
        )}
        {Array.from({ length: panels }, (_, i) => (
          <rect key={i} x={x + i * w} y={y} width={w} height={h} fill={`url(#${id}g)`} />
        ))}
        <path d={`M${x + run * 0.06} ${y + h * 0.62} L${x + run * 0.06 + h * 0.4} ${y} h${h * 0.09} L${x + run * 0.06} ${y + h * 0.77} Z`} fill="#fff" fillOpacity="0.2" />
      </g>

      {/* meeting lines: interlocks, posts or sashes */}
      {Array.from({ length: panels - 1 }, (_, i) => (
        <rect key={i} x={x + (i + 1) * w - meet / 2} y={y} width={meet} height={h} fill={frame} />
      ))}
      {(casement || bifold) &&
        Array.from({ length: panels }, (_, i) => {
          const l = x + i * w;
          const hingeLeft = casement ? i === 0 : i % 2 === 0;
          return (
            <path
              key={i}
              d={hingeLeft ? `M${l + w - 90} ${y + 90} L${l + 90} ${y + h / 2} L${l + w - 90} ${y + h - 90}` : `M${l + 90} ${y + 90} L${l + w - 90} ${y + h / 2} L${l + 90} ${y + h - 90}`}
              fill="none"
              stroke="#fff"
              strokeOpacity="0.75"
              strokeWidth={line}
              strokeDasharray={`${line * 7} ${line * 5}`}
            />
          );
        })}

      {/* frame face */}
      {!allHidden && (
        <path
          fillRule="evenodd"
          fill={frame}
          d={`M${x - face} ${y - face} H${x + run + (sideHidden ? 0 : face)} V${y + h + (partition ? 0 : face * 0.6)} H${x - face} Z M${x} ${y} V${y + h} H${x + run} V${y} Z`}
        />
      )}
      {(allHidden || sideHidden) && (
        <g fill="none" stroke={frame} strokeOpacity="0.55" strokeWidth={line} strokeDasharray={`${line * 6} ${line * 5}`}>
          {allHidden && <rect x={x - 105} y={y - 105} width={run + 210} height={h + 210} />}
          {sideHidden && <path d={`M${x + run} ${y - face} h${w * 0.45} v${h + face} h${-w * 0.45}`} />}
        </g>
      )}
      {sill > 0 && <rect x={x - 90} y={y + h + face * 0.6} width={run + 180} height={45} fill="#B4A78F" />}

      {/* light on the floor */}
      {sill === 0 && <path d={`M${x} ${floor} H${x + run} L${x + run - run * 0.12} ${H} H${x - run * 0.12} Z`} fill={`url(#${id}f)`} />}

      {!thumb && (
        <g fill="#6E6557" transform={`translate(${x - 720} ${floor + 60})`}>
          <circle cx="0" cy="-1590" r="112" />
          <path d="M-195 -1360 q195 -105 390 0 l34 560 h-94 l-26 800 h-94 l-15 -720 l-15 720 h-94 l-26 -800 h-94 Z" />
        </g>
      )}
    </svg>
  );
};
