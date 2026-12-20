/** Port of Foodable `apps/web/src/view/lib/geometry.ts` (widget gauge + rings). */

export type MacroKey = "protein" | "carbs" | "fat";
export const MACRO_ORDER: readonly MacroKey[] = ["protein", "carbs", "fat"];
export const KCAL_PER_GRAM = { protein: 4, carbs: 4, fat: 9 } as const;

export type GaugeSpec = { radius: number; stroke: number; gapDeg: number };
export const GAUGE_SPECS = {
  widget: { radius: 61, stroke: 10, gapDeg: 1.44 },
} as const;

export type RingSpec = {
  radii: readonly [number, number, number];
  stroke: number;
};
export const RING_SPECS = {
  phone: { radii: [18, 12.5, 7] as const, stroke: 4 },
};

export const AVERAGE_GOAL_AT = 0.92;

export type ArcBox = { width: number; height: number; cx: number; cy: number };

function geoRound2(n: number): number {
  if (!Number.isFinite(n)) return 0;
  const r = Math.round(n * 100) / 100;
  return Object.is(r, -0) ? 0 : r;
}

function geoFmt(n: number): string {
  return Object.is(geoRound2(n), -0) ? "0" : String(geoRound2(n));
}

function geoClamp01(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.min(1, Math.max(0, n));
}

function geoPointOnArc(
  cx: number,
  cy: number,
  r: number,
  f: number,
): [number, number] {
  const t = Math.PI * f;
  return [geoRound2(cx - r * Math.cos(t)), geoRound2(cy - r * Math.sin(t))];
}

function geoFiniteNonNeg(n: number | null | undefined): number {
  if (n == null || !Number.isFinite(n) || n < 0) return 0;
  return n;
}

function geoFinitePositive(n: number | null | undefined): number | null {
  if (n == null || !Number.isFinite(n) || n <= 0) return null;
  return n;
}

export function arcBox(radius: number, stroke: number): ArcBox {
  const cx = geoRound2(radius + stroke / 2);
  const cy = geoRound2(radius + stroke / 2);
  return {
    width: geoRound2(2 * radius + stroke),
    height: geoRound2(radius + stroke),
    cx,
    cy,
  };
}

export function arcPath(
  cx: number,
  cy: number,
  r: number,
  from: number,
  to: number,
): string {
  const a = geoClamp01(from);
  const b = geoClamp01(to);
  const lo = Math.min(a, b);
  const hi = Math.max(a, b);
  const [x0, y0] = geoPointOnArc(cx, cy, r, lo);
  const [x1, y1] = geoPointOnArc(cx, cy, r, hi);
  return `M ${geoFmt(x0)} ${geoFmt(y0)} A ${geoFmt(r)} ${geoFmt(r)} 0 0 1 ${geoFmt(x1)} ${geoFmt(y1)}`;
}

export function arcLength(r: number, from: number, to: number): number {
  const a = geoClamp01(from);
  const b = geoClamp01(to);
  return geoRound2(Math.PI * r * Math.abs(b - a));
}

export type Arc = { d: string; from: number; to: number; length: number };

export type GaugeStatus = "no-goal" | "under" | "at" | "over";

export type CalorieGauge = {
  box: ArcBox;
  radius: number;
  stroke: number;
  track: Arc;
  segments: Array<Arc & { key: MacroKey }>;
  status: GaugeStatus;
  remaining: number | null;
  ratio: number | null;
};

export function calorieGauge(
  input: {
    goal: number | null | undefined;
    eaten: number | null | undefined;
    protein_g?: number | null;
    carbs_g?: number | null;
    fat_g?: number | null;
  },
  spec: GaugeSpec = GAUGE_SPECS.widget,
): CalorieGauge {
  const { radius, stroke, gapDeg } = spec;
  const box = arcBox(radius, stroke);
  const track: Arc = {
    d: arcPath(box.cx, box.cy, radius, 0, 1),
    from: 0,
    to: 1,
    length: arcLength(radius, 0, 1),
  };

  const goal = geoFinitePositive(input.goal);
  const eaten = geoFiniteNonNeg(input.eaten);
  const protein_g = geoFiniteNonNeg(input.protein_g);
  const carbs_g = geoFiniteNonNeg(input.carbs_g);
  const fat_g = geoFiniteNonNeg(input.fat_g);

  if (goal === null) {
    return {
      box,
      radius,
      stroke,
      track,
      segments: [],
      status: "no-goal",
      remaining: null,
      ratio: null,
    };
  }

  const remaining = Math.round(goal) - Math.round(eaten);
  const ratio = eaten / goal;
  let status: GaugeStatus = "under";
  if (remaining === 0) status = "at";
  else if (remaining < 0) status = "over";

  const grams: Record<MacroKey, number> = {
    protein: protein_g,
    carbs: carbs_g,
    fat: fat_g,
  };
  const kcals = MACRO_ORDER.map((key) => grams[key] * KCAL_PER_GRAM[key]);
  const kcalSum = kcals.reduce((a, b) => a + b, 0);
  const gap = (Number.isFinite(gapDeg) ? Math.max(0, gapDeg) : 0) / 180;

  const shareByKey: Record<MacroKey, number> = {
    protein: 0,
    carbs: 0,
    fat: 0,
  };
  if (kcalSum > 0) {
    const scale = kcalSum > goal ? 1 / kcalSum : 1 / goal;
    for (let i = 0; i < MACRO_ORDER.length; i++) {
      shareByKey[MACRO_ORDER[i]!] = (kcals[i] ?? 0) * scale;
    }
  }

  const segments: Array<Arc & { key: MacroKey }> = [];
  let cursor = 0;
  for (const key of MACRO_ORDER) {
    const share = shareByKey[key];
    if (share <= 0) continue;
    const from = cursor;
    const to = cursor + share - gap;
    if (to <= from) {
      cursor += share;
      continue;
    }
    const cappedTo = Math.min(to, 1);
    if (cappedTo <= from) {
      cursor += share;
      continue;
    }
    segments.push({
      key,
      from,
      to: cappedTo,
      d: arcPath(box.cx, box.cy, radius, from, cappedTo),
      length: arcLength(radius, from, cappedTo),
    });
    cursor += share;
  }

  return { box, radius, stroke, track, segments, status, remaining, ratio };
}

export type MacroRing = {
  key: MacroKey;
  radius: number;
  track: Arc;
  fill: Arc | null;
  fraction: number;
};

export function macroRings(
  day: Record<MacroKey, { value: number | null; goal: number | null }>,
  spec: RingSpec = RING_SPECS.phone,
): { box: ArcBox; stroke: number; rings: MacroRing[] } {
  const { radii, stroke } = spec;
  const box = arcBox(radii[0], stroke);
  const rings: MacroRing[] = [];
  for (let i = 0; i < MACRO_ORDER.length; i++) {
    const key = MACRO_ORDER[i]!;
    const radius = radii[i]!;
    const value = geoFiniteNonNeg(day[key].value);
    const goal = geoFinitePositive(day[key].goal);
    const track: Arc = {
      d: arcPath(box.cx, box.cy, radius, 0, 1),
      from: 0,
      to: 1,
      length: arcLength(radius, 0, 1),
    };
    let fraction = 0;
    let fill: Arc | null = null;
    if (goal !== null) {
      fraction = Math.min(value / goal, 1);
      if (value > 0) {
        fill = {
          d: arcPath(box.cx, box.cy, radius, 0, fraction),
          from: 0,
          to: fraction,
          length: arcLength(radius, 0, fraction),
        };
      }
    }
    rings.push({ key, radius, track, fill, fraction });
  }
  return { box, stroke, rings };
}

export type BarFill = {
  fraction: number;
  ratio: number | null;
  over: boolean;
  goalMarker: number | null;
};

export function barFill(
  value: number | null | undefined,
  goal: number | null | undefined,
  opts?: { goalAt?: number },
): BarFill {
  const raw = opts?.goalAt;
  const goalAt =
    raw === undefined || !Number.isFinite(raw)
      ? 1
      : Math.min(1, Math.max(0, raw));
  const v = geoFiniteNonNeg(value);
  const g = geoFinitePositive(goal);
  if (g === null) {
    return { fraction: 0, ratio: null, over: false, goalMarker: null };
  }
  const ratio = v / g;
  return {
    fraction: Math.min(ratio * goalAt, 1),
    ratio,
    over: v > g,
    goalMarker: goalAt,
  };
}
