// Imperial equivalents for metric specification values, for international
// readers. Pure arithmetic on the published metric figure: the metric value
// stays the specification, the conversion is shown beside it as a guide.
// Returns null when a value has no unit this helper understands.

const fmt = (n: number, digits: number) => {
  const s = n.toFixed(digits);
  return s.includes(".") ? s.replace(/\.?0+$/, "") : s;
};

// Numbers written before the unit (so "for 2 coats" after it is ignored),
// with the separator between the first two kept: ranges, pairs or sizes.
function parts(v: string, unit: RegExp): { n: number[]; sep: string } | null {
  const m = v.match(unit);
  if (!m || m.index === undefined) return null;
  const head = v.slice(0, m.index);
  const found = [...head.matchAll(/\d+(?:\.\d+)?/g)];
  if (found.length === 0 || found.length > 2) return null;
  let sep = " – ";
  if (found.length === 2) {
    const between = head.slice(found[0].index! + found[0][0].length, found[1].index!);
    if (between.includes("/")) sep = " / ";
    else if (/[×x]/.test(between)) sep = " × ";
  }
  return { n: found.map((f) => Number(f[0])), sep };
}

export function imperialOf(value: string): string | null {
  const v = value.trim();
  if (!v) return null;
  const conv = (unit: RegExp, f: (x: number) => string, suffix: string) => {
    const p = parts(v, unit);
    return p ? `≈ ${p.n.map(f).join(p.sep)} ${suffix}` : null;
  };
  // Area per volume: "6.0 - 8.0 m² / liter" → ft² per US gallon
  if (/m²\s*\/\s*(liter|litre|l)\b/i.test(v)) return conv(/m²/i, (x) => fmt(x * 40.746, 0), "ft² per US gal");
  // Weight per area: "1.5 - 1.8 kg / m²" → lb per ft²
  if (/kg\s*\/\s*m²/i.test(v)) return conv(/kg/i, (x) => fmt(x * 0.204816, x * 0.204816 < 0.1 ? 3 : 2), "lb / ft²");
  // Lengths: "2500 mm", "5 – 20 mm", "2.0 mm to 3.0 mm", "16 × 25 mm"
  if (/\d\s*mm\b/i.test(v)) {
    const last = [...v.matchAll(/mm\b/gi)].pop()!;
    const p = parts(v.slice(0, last.index! + 2).replace(/\s*mm\b(?=.*mm\b)/gi, ""), /mm\b/i);
    return p ? `≈ ${p.n.map((x) => fmt(x / 25.4, x >= 100 ? 1 : 2)).join(p.sep)} in` : null;
  }
  // Weights: "180 kg", "300 / 600 kg", "180 kg (2 rollers)"
  if (/\d\s*kg\b/i.test(v) && !/,/.test(v)) return conv(/kg\b/i, (x) => fmt(x * 2.20462, 0), "lb");
  return null;
}
