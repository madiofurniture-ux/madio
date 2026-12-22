// Line-drawn front elevations of opening types, in the style of an
// architect's window schedule. They are drawings, not photographs, so they
// stand in wherever a system has no real photo and illustrate the opening
// types without borrowing anyone's imagery. Not to scale.
import React from "react";

export type ElevationType =
  | "sliding-2"
  | "sliding-3"
  | "slidefold"
  | "casement"
  | "fixed"
  | "combination"
  | "partition"
  | "mesh";

const W = 240;
const H = 180;
const F = { x: 34, y: 18, w: 188, h: 132 }; // outer frame

const Arrow: React.FC<{ x1: number; x2: number; y: number }> = ({ x1, x2, y }) => {
  const dir = x2 > x1 ? 1 : -1;
  return (
    <g>
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <polyline points={`${x2 - 6 * dir},${y - 4} ${x2},${y} ${x2 - 6 * dir},${y + 4}`} fill="none" />
    </g>
  );
};

// Sliding panels: n panels across the frame with a narrow overlap at each
// interlock. Arrows show which way each moving panel slides.
const Sliding: React.FC<{ n: number; fixedFirst?: boolean; y?: number; h?: number }> = ({ n, fixedFirst, y = F.y, h = F.h }) => {
  const inset = 4;
  const overlap = 4;
  const pw = (F.w - inset * 2 + overlap * (n - 1)) / n;
  return (
    <g>
      {Array.from({ length: n }, (_, i) => {
        const x = F.x + inset + i * (pw - overlap);
        const mid = y + h / 2;
        const moving = !(fixedFirst && i === 0);
        const toLeft = i >= n / 2;
        return (
          <g key={i}>
            <rect x={x} y={y + inset} width={pw} height={h - inset * 2} fill="none" />
            {moving ? (
              toLeft ? (
                <Arrow x1={x + pw * 0.7} x2={x + pw * 0.3} y={mid} />
              ) : (
                <Arrow x1={x + pw * 0.3} x2={x + pw * 0.7} y={mid} />
              )
            ) : (
              <text x={x + pw / 2} y={mid + 3} textAnchor="middle" fontSize="8" stroke="none" fill="currentColor" opacity="0.6">
                FIXED
              </text>
            )}
          </g>
        );
      })}
    </g>
  );
};

const Shapes: Record<ElevationType, React.FC> = {
  "sliding-2": () => <Sliding n={2} />,
  "sliding-3": () => <Sliding n={3} />,
  slidefold: () => {
    const n = 5;
    const pw = (F.w - 8) / n;
    return (
      <g>
        {Array.from({ length: n }, (_, i) => {
          const x = F.x + 4 + i * pw;
          return <rect key={i} x={x} y={F.y + 4} width={pw} height={F.h - 8} fill="none" />;
        })}
        {/* fold marks: chevrons point to the hinge between paired panels */}
        {Array.from({ length: n - 1 }, (_, i) => {
          const x = F.x + 4 + (i + 1) * pw;
          const up = i % 2 === 0;
          return (
            <polyline
              key={i}
              points={`${x - pw * 0.35},${F.y + F.h - 22} ${x},${F.y + F.h - (up ? 34 : 10)} ${x + pw * 0.35},${F.y + F.h - 22}`}
              fill="none"
              opacity="0.7"
            />
          );
        })}
        <Arrow x1={F.x + F.w - 30} x2={F.x + 30} y={F.y + 30} />
      </g>
    );
  },
  casement: () => {
    const half = (F.w - 8) / 2;
    const top = F.y + 4;
    const bottom = F.y + F.h - 4;
    return (
      <g>
        {[0, 1].map((i) => {
          const x = F.x + 4 + i * half;
          // Opening-direction triangle: lines meet at the hinge side.
          const hingeX = i === 0 ? x : x + half;
          const freeX = i === 0 ? x + half : x;
          return (
            <g key={i}>
              <rect x={x} y={top} width={half} height={bottom - top} fill="none" />
              <polyline points={`${freeX - (i === 0 ? 6 : -6)},${top + 6} ${hingeX + (i === 0 ? 6 : -6)},${(top + bottom) / 2} ${freeX - (i === 0 ? 6 : -6)},${bottom - 6}`} fill="none" strokeDasharray="4 3" />
            </g>
          );
        })}
      </g>
    );
  },
  fixed: () => (
    <g>
      <rect x={F.x + 4} y={F.y + 4} width={F.w - 8} height={F.h - 8} fill="none" />
      <text x={F.x + F.w / 2} y={F.y + F.h / 2 + 3} textAnchor="middle" fontSize="9" stroke="none" fill="currentColor" opacity="0.6">
        FIXED
      </text>
    </g>
  ),
  combination: () => {
    const transom = 38;
    return (
      <g>
        <rect x={F.x + 4} y={F.y + 4} width={F.w - 8} height={transom - 6} fill="none" />
        <text x={F.x + F.w / 2} y={F.y + transom / 2 + 4} textAnchor="middle" fontSize="8" stroke="none" fill="currentColor" opacity="0.6">
          FIXED
        </text>
        <Sliding n={3} fixedFirst y={F.y + transom} h={F.h - transom} />
      </g>
    );
  },
  partition: () => {
    const n = 4;
    const pw = (F.w - 8) / n;
    return (
      <g>
        {Array.from({ length: n }, (_, i) => (
          <rect key={i} x={F.x + 4 + i * pw} y={F.y + 4} width={pw} height={F.h - 8} fill="none" />
        ))}
        <line x1={F.x + 4} y1={F.y + 48} x2={F.x + F.w - 4} y2={F.y + 48} opacity="0.5" />
      </g>
    );
  },
  mesh: () => (
    <g>
      <Sliding n={2} />
      <g opacity="0.35">
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={F.x + F.w / 2 + 4 + i * 7} y1={F.y + 10} x2={F.x + F.w / 2 + 4 + i * 7} y2={F.y + F.h - 10} />
        ))}
      </g>
    </g>
  ),
};

export const Elevation: React.FC<{
  type: ElevationType;
  /** e.g. "up to 6000 mm", drawn as a height dimension. */
  heightLabel?: string;
  /** e.g. "19 mm interlock", drawn under the frame. */
  noteLabel?: string;
  title: string;
  className?: string;
}> = ({ type, heightLabel, noteLabel, title, className = "" }) => {
  const Shape = Shapes[type];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={title}
      className={className}
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <title>{title}</title>
      {/* outer frame, drawn double like a profile */}
      <rect x={F.x} y={F.y} width={F.w} height={F.h} fill="none" strokeWidth="2" />
      <Shape />
      {heightLabel && (
        <g opacity="0.75">
          <line x1={18} y1={F.y} x2={18} y2={F.y + F.h} strokeWidth="0.8" />
          <line x1={13} y1={F.y} x2={23} y2={F.y} strokeWidth="0.8" />
          <line x1={13} y1={F.y + F.h} x2={23} y2={F.y + F.h} strokeWidth="0.8" />
          <text
            x={11}
            y={F.y + F.h / 2}
            fontSize="8"
            stroke="none"
            fill="currentColor"
            textAnchor="middle"
            transform={`rotate(-90 11 ${F.y + F.h / 2})`}
          >
            {heightLabel}
          </text>
        </g>
      )}
      {noteLabel && (
        <text x={F.x + F.w / 2} y={H - 10} fontSize="8.5" stroke="none" fill="currentColor" textAnchor="middle" opacity="0.75">
          {noteLabel}
        </text>
      )}
    </svg>
  );
};

/** Which elevation best shows a system, by family and name. */
export const elevationFor = (systemId: string, family?: string): ElevationType => {
  if (systemId === "bifold") return "slidefold";
  if (family === "casement") return "casement";
  if (family === "glass-partitions") return "partition";
  if (systemId.startsWith("imperial-slim") || systemId === "vista-slim") return "sliding-3";
  return "sliding-2";
};

/** The opening types listed in windowDoorTypologies, drawn. */
export const typologyElevation: Record<string, ElevationType> = {
  "2-Track Sliding": "sliding-2",
  "3-Track Sliding": "sliding-3",
  "Casement (Openable)": "casement",
  "Fixed Glazing": "fixed",
  "Combination Systems": "combination",
  "Pleated Net Integration": "mesh",
};
