// Technical blocks for the MAP finish pages: the coat-by-coat drawing and
// table, the quantity guide, the digital shade card and the specification
// clause. All figures come from src/data/mapSystems.ts and collections.ts.
import React, { useId, useMemo, useState } from "react";
import { Check, Copy } from "lucide-react";
import { perSqm, perUnit, quantity, type BuildUp, type Coat, type CoatRole } from "../../data/mapSystems";
import type { ShadeGroup } from "../../data/mapShades";
import { hasValue, type Collection } from "./mapData";

const ROLE_FILL: Record<CoatRole, string> = {
  Primer: "#D8C08A",
  Base: "#CFC6B5",
  Reinforcement: "#E6E1D6",
  Finish: "#B9AE9C",
  Tone: "#A98F6B",
  "Between coats": "#DDE3E2",
  Protection: "#F7F7F3",
};

/* -------------------------------------------------------------- drawing */

/** Peeled-back axonometric of the coats, numbered to match the table. Not to scale. */
export const BuildUpDrawing: React.FC<{ build: BuildUp; texture: string; name: string }> = ({ build, texture, name }) => {
  const uid = useId().replace(/:/g, "");
  const coats = build.coats;
  const n = coats.length;
  const W = 300;
  const step = Math.min(52, 230 / n);
  const T = 13;
  const DX = 74;
  const DY = 62;
  const baseH = 34;
  const H = 120 + n * 34 + baseH;
  const baseY = H - baseH - 16;
  const x0 = 14;
  const bubbleX = 428;

  const slab = (w: number, y: number, t: number) => ({
    front: `M${x0} ${y} h${w} v${t} h${-w} Z`,
    top: `M${x0} ${y} l${DX} ${-DY} h${w} l${-DX} ${DY} Z`,
    side: `M${x0 + w} ${y} l${DX} ${-DY} v${t} l${-DX} ${DY} Z`,
  });
  const base = slab(W, baseY, baseH);
  const labelGap = Math.min(40, (H - 46) / (n + 1));

  return (
    <figure>
      <svg
        viewBox={`0 0 450 ${H}`}
        role="img"
        aria-label={`${name}, ${build.label.toLowerCase()}: layers from the substrate up: ${coats.map((c) => c.name).join(", ")}`}
        className="w-full h-auto"
      >
        <defs>
          <pattern id={`${uid}h`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <line x1="0" y1="0" x2="0" y2="7" stroke="#8d8576" strokeWidth="1" />
          </pattern>
          <pattern id={`${uid}m`} width="8" height="8" patternUnits="userSpaceOnUse">
            <path d="M0 0H8M0 0V8" stroke="#8d8576" strokeWidth="1" fill="none" />
          </pattern>
          <pattern id={`${uid}t`} width="420" height="315" patternUnits="userSpaceOnUse">
            <image href={texture} width="420" height="315" preserveAspectRatio="xMidYMid slice" />
          </pattern>
        </defs>

        {/* Substrate */}
        <path d={base.top} fill="#DAD3C6" stroke="#121212" strokeWidth="0.7" />
        <path d={base.front} fill="#C9C1B2" stroke="#121212" strokeWidth="0.7" />
        <path d={base.front} fill={`url(#${uid}h)`} opacity="0.55" />
        <path d={base.side} fill="#B4AB9A" stroke="#121212" strokeWidth="0.7" />

        {coats.map((c, i) => {
          const w = W - (i + 1) * step + step * 0.25;
          const y = baseY - (i + 1) * T;
          const s = slab(w, y, T);
          const isFinish = c.role === "Finish";
          return (
            <g key={i} stroke="#121212" strokeWidth="0.7">
              <path d={s.top} fill={isFinish ? `url(#${uid}t)` : ROLE_FILL[c.role]} fillOpacity={c.role === "Protection" ? 0.82 : 1} />
              {c.role === "Reinforcement" && <path d={s.top} fill={`url(#${uid}m)`} stroke="none" />}
              <path d={s.front} fill={ROLE_FILL[c.role]} />
              <path d={s.side} fill={ROLE_FILL[c.role]} />
              <path d={s.side} fill="#121212" fillOpacity="0.14" stroke="none" />
            </g>
          );
        })}

        {/* Callouts: 0 is the substrate */}
        {[null, ...coats].map((_, i) => {
          const w = i === 0 ? W : W - i * step + step * 0.25;
          const next = i === n ? w - step * 0.9 : W - (i + 1) * step + step * 0.25;
          const y = baseY - i * T;
          const px = x0 + (w + next) / 2 + DX * 0.72;
          const py = y - DY * 0.72;
          const ly = H - 34 - i * labelGap;
          return (
            <g key={`c${i}`}>
              <path d={`M${px} ${py} L${bubbleX - 34} ${ly} H${bubbleX - 13}`} fill="none" stroke="#121212" strokeWidth="0.8" />
              <circle cx={px} cy={py} r="2.4" fill="#C5A059" stroke="#121212" strokeWidth="0.6" />
              <circle cx={bubbleX} cy={ly} r="13" fill="#fff" stroke="#C5A059" strokeWidth="1.2" />
              <text x={bubbleX} y={ly + 4.6} textAnchor="middle" fontSize="13" fontFamily="Inter, sans-serif" fill="#121212">
                {i}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-xs text-brand-grey leading-relaxed">
        0 is the prepared substrate. Layer thickness is drawn for reading, not to scale.
      </figcaption>
    </figure>
  );
};

/* ------------------------------------------- build-up with quantity guide */

const fmtQty = (v: number) => (v < 10 ? v.toFixed(1) : Math.ceil(v).toString());

export const BuildUpExplorer: React.FC<{ c: Collection; builds: BuildUp[] }> = ({ c, builds }) => {
  const [id, setId] = useState(builds[0].id);
  const [area, setArea] = useState("50");
  const [unit, setUnit] = useState<"m²" | "sq ft">("m²");
  const build = builds.find((b) => b.id === id) ?? builds[0];
  const n = Number(area);
  const sqm = Number.isFinite(n) && n > 0 ? (unit === "m²" ? n : n / 10.764) : 0;

  return (
    <div>
      {builds.length > 1 && (
        <div className="flex flex-wrap gap-2 mb-8" role="group" aria-label={`${c.name} versions`}>
          {builds.map((b) => (
            <button
              key={b.id}
              type="button"
              aria-pressed={b.id === build.id}
              onClick={() => setId(b.id)}
              className={`px-4 py-2.5 text-[11px] uppercase tracking-[0.16em] border transition-colors ${
                b.id === build.id
                  ? "bg-charcoal text-white border-charcoal"
                  : "border-black/15 text-brand-grey hover:border-charcoal hover:text-brand-black"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 bg-warm-white border border-black/10 p-5 sm:p-7">
          <BuildUpDrawing build={build} texture={c.image} name={c.name} />
        </div>
        <div className="lg:col-span-7">
          <p className="text-sm text-brand-grey">
            <span className="text-brand-black">{build.label}</span>
            {build.note ? `: ${build.note.charAt(0).toLowerCase()}${build.note.slice(1)}` : ""}
          </p>
          <div className="mt-4 overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-sm border-t border-black/15">
              <thead>
                <tr className="text-[10px] uppercase tracking-[0.16em] text-brand-grey border-b border-black/10">
                  <th scope="col" className="py-3 pr-3 font-medium w-8">No.</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Layer</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Coats</th>
                  <th scope="col" className="py-3 pr-4 font-medium">Consumption</th>
                  <th scope="col" className="py-3 font-medium text-right">
                    For {sqm ? area : "–"} {unit}
                  </th>
                </tr>
              </thead>
              <tbody>
                {build.coats.map((k, i) => (
                  <BuildUpRow key={`${build.id}-${i}`} k={k} no={i + 1} sqm={sqm} />
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-6 flex flex-wrap items-end gap-4 border border-black/10 bg-warm-white p-5">
            <label className="text-[10px] uppercase tracking-[0.16em] text-brand-grey">
              Area to cover
              <input
                type="number"
                min="1"
                inputMode="decimal"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className="mt-2 block w-32 bg-white border border-black/20 px-3 py-2.5 text-base text-brand-black focus:outline-none focus:border-brand-gold"
              />
            </label>
            <div className="flex" role="group" aria-label="Area unit">
              {(["m²", "sq ft"] as const).map((u) => (
                <button
                  key={u}
                  type="button"
                  aria-pressed={unit === u}
                  onClick={() => setUnit(u)}
                  className={`px-4 py-[11px] text-sm border ${unit === u ? "bg-charcoal text-white border-charcoal" : "bg-white border-black/20 text-brand-grey"}`}
                >
                  {u}
                </button>
              ))}
            </div>
            <p className="flex-1 min-w-[200px] text-xs text-brand-grey leading-relaxed">
              Planning quantities before wastage. The surface, the texture and the applicator's hand change consumption, so
              we confirm quantities after a site measure.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const BuildUpRow: React.FC<{ k: Coat; no: number; sqm: number }> = ({ k, no, sqm }) => {
  const q = quantity(k, sqm);
  return (
    <tr className="border-b border-black/10 align-top">
      <td className="py-4 pr-3 font-serif text-lg text-brand-gold leading-none">{no}</td>
      <th scope="row" className="py-4 pr-4 font-normal text-brand-black">
        {k.name}
        <span className="block text-[11px] text-brand-grey mt-1">{k.role}</span>
      </th>
      <td className="py-4 pr-4 text-brand-grey whitespace-nowrap">{k.coats}</td>
      <td className="py-4 pr-4 text-brand-grey whitespace-nowrap">
        {k.sqft ? (
          <>
            {perSqm(k)}
            <span className="block text-[11px] mt-1">{perUnit(k)}</span>
          </>
        ) : (
          "Full area"
        )}
      </td>
      <td className="py-4 text-right text-brand-black tabular-nums whitespace-nowrap">
        {q ? `${fmtQty(q)} ${k.unit}` : k.sqft ? "–" : "Full area"}
      </td>
    </tr>
  );
};

/* ----------------------------------------------------------- shade card */

const isDark = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return ((v >> 16) & 255) * 0.299 + ((v >> 8) & 255) * 0.587 + (v & 255) * 0.114 < 140;
};

export const ShadeCard: React.FC<{ groups: ShadeGroup[]; dense?: boolean }> = ({ groups, dense }) => (
  <div className="space-y-8">
    {groups.map((g, gi) => (
      <div key={g.label || gi}>
        {g.label && <h3 className="text-sm text-brand-black mb-3">{g.label}</h3>}
        <ul
          className={`grid gap-px bg-black/10 border border-black/10 ${
            dense ? "grid-cols-4 sm:grid-cols-6 lg:grid-cols-12" : "grid-cols-3 sm:grid-cols-5 lg:grid-cols-8"
          }`}
        >
          {g.shades.map(([code, hex]) => (
            <li key={code} className={`${dense ? "h-16" : "h-24"} flex items-end p-2`} style={{ backgroundColor: hex }}>
              <span className={`font-mono text-[10px] leading-tight ${isDark(hex) ? "text-white" : "text-brand-black"}`}>{code}</span>
            </li>
          ))}
        </ul>
      </div>
    ))}
  </div>
);

/* ------------------------------------------------- specification clause */

export function specClause(c: Collection, builds: BuildUp[]): string {
  const lines = [
    `${c.name.toUpperCase()}: ${c.tagline.toLowerCase()}, by Madio Architectural Plasters (MADIO), Hyderabad.`,
    `Shade: ${hasValue(c.shadePrefix) ? `[code from the ${c.name} card: ${c.shadePrefix}]` : "[to approved sample]"}. Final sheen: [matt / satin / gloss].`,
  ];
  if (hasValue(c.specs.substrate)) lines.push(`Substrate: ${c.specs.substrate}. Sound, dry, clean and level before work starts.`);
  else lines.push("Substrate: sound, dry, clean and level before work starts; suitability confirmed by MADIO at site survey.");
  if (hasValue(c.specs.thickness)) lines.push(`Finish thickness: ${c.specs.thickness}.`);
  for (const b of builds) {
    lines.push(`Build-up${builds.length > 1 ? ` (${b.label})` : ""}:`);
    b.coats.forEach((k, i) => lines.push(`  ${i + 1}. ${k.name}, ${k.coats}${k.sqft ? `, about ${perSqm(k)}` : ""}.`));
  }
  if (!builds.length && hasValue(c.specs.application)) lines.push(`Application: ${c.specs.application}`);
  if (hasValue(c.specs.voc)) lines.push(`VOC: ${c.specs.voc}.`);
  lines.push("Sample: A4 board in the chosen shade and texture, approved before work starts and kept on site as the reference.");
  lines.push("Application by MADIO's own applicators.");
  return lines.join("\n");
}

export const CopyBlock: React.FC<{ text: string; label: string }> = ({ text, label }) => {
  const [done, setDone] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      window.setTimeout(() => setDone(false), 2200);
    } catch {
      setDone(false);
    }
  };
  return (
    <div className="border border-black/10 bg-warm-white">
      <div className="flex items-center justify-between gap-4 border-b border-black/10 px-5 py-3">
        <span className="text-[11px] uppercase tracking-[0.16em] text-brand-grey">{label}</span>
        <button
          type="button"
          onClick={copy}
          className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-brand-black hover:text-brand-gold transition-colors"
        >
          {done ? <Check size={14} /> : <Copy size={14} />} {done ? "Copied" : "Copy text"}
        </button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-mono text-[12px] leading-relaxed text-brand-black p-5">{text}</pre>
    </div>
  );
};

/* ------------------------------------------------------- key data strip */

export const KeyData: React.FC<{ items: { label: string; value: string }[] }> = ({ items }) => {
  const list = useMemo(() => items.filter((i) => hasValue(i.value)), [items]);
  if (list.length < 2) return null;
  return (
    <dl className="flex flex-wrap border-y border-black/15">
      {list.map((i) => (
        <div key={i.label} className="flex-1 basis-[45%] md:basis-[180px] py-5 pr-6">
          <dt className="text-[10px] uppercase tracking-[0.16em] text-brand-grey">{i.label}</dt>
          <dd className="mt-2 text-[15px] leading-snug text-brand-black">{i.value}</dd>
        </div>
      ))}
    </dl>
  );
};
