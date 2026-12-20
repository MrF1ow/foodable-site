import { calorieGauge, type MacroKey } from "./geometry";
import { Bar, Dot, litres, fmt } from "./primitives";

const STROKE: Record<MacroKey, string> = {
  protein: "var(--protein)",
  carbs: "var(--carbs)",
  fat: "var(--fat)",
};

export type NutrientVals = {
  calories: number;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  sugar_g?: number | null;
  fiber_g?: number | null;
  caffeine_mg?: number | null;
  alcohol_g?: number | null;
  water_ml?: number | null;
};

const DRINK_G = 14;

function Gauge({ vals, goal }: { vals: NutrientVals; goal: NutrientVals }) {
  const g = calorieGauge({
    goal: goal.calories,
    eaten: vals.calories,
    protein_g: vals.protein_g,
    carbs_g: vals.carbs_g,
    fat_g: vals.fat_g,
  });
  const remaining = g.remaining ?? 0;
  const over = g.status === "over";
  const caption =
    g.status === "over"
      ? "kcal over"
      : g.status === "at"
        ? "at goal"
        : "kcal left";
  const value =
    g.status === "at" ? "0" : fmt(Math.abs(remaining), 0);

  return (
    <div className="relative h-[71px] w-[132px] flex-none">
      <svg
        width={g.box.width}
        height={g.box.height}
        viewBox={`0 0 ${g.box.width} ${g.box.height}`}
        className="overflow-visible"
        aria-hidden="true"
      >
        <path
          d={g.track.d}
          fill="none"
          stroke="var(--track)"
          strokeWidth={g.stroke}
          strokeLinecap="round"
        />
        {g.segments.map((s) => (
          <path
            key={s.key}
            d={s.d}
            fill="none"
            stroke={STROKE[s.key]}
            strokeWidth={g.stroke}
          />
        ))}
      </svg>
      <div className="absolute top-[22px] right-0 left-0 flex flex-col items-center gap-px">
        <span
          className={`text-[30px] leading-9 font-semibold tracking-[-0.02em] ${over ? "text-over" : ""}`}
        >
          {value}
        </span>
        <span className="text-[11px] leading-[13px] text-muted-foreground">
          {caption}
        </span>
      </div>
    </div>
  );
}

function MacroBar({
  label,
  color,
  value,
  target,
  unit,
}: {
  label: string;
  color: string;
  value: number;
  target: number;
  unit: string;
}) {
  const frac = target > 0 ? Math.min(value / target, 1) : 0;
  return (
    <div className="flex flex-col gap-[5px]">
      <div className="flex items-center gap-[5px] text-xs leading-[15px]">
        <Dot color={color} />
        <span className="min-w-0 flex-1 truncate text-muted-foreground">
          {label}
        </span>
        <span className="font-semibold whitespace-nowrap">{fmt(value, 0)}</span>
        <span className="text-[11px] leading-[13px] font-normal whitespace-nowrap text-faint">
          / {fmt(target, 0)} {unit}
        </span>
      </div>
      <Bar fraction={frac} color={color} />
    </div>
  );
}

type Limit = {
  label: string;
  color: string;
  value: number;
  target: number;
  unit: string;
  decimals: number;
  ceiling?: boolean;
  drinks?: boolean;
};

function LimitCell({ m }: { m: Limit }) {
  const shownVal = m.drinks ? (m.value / DRINK_G).toFixed(1) : fmt(m.value, m.decimals);
  const shownTgt = m.drinks ? (m.target / DRINK_G).toFixed(1) : fmt(m.target, m.decimals);
  const over = !!m.ceiling && m.value > m.target;
  const frac = m.target > 0 ? Math.min(m.value / m.target, 1) : 0;
  return (
    <div className="flex min-w-0 flex-col gap-1">
      <span className="text-[11px] leading-[13px] text-faint">{m.label}</span>
      <span className="flex min-w-0 items-baseline gap-[3px] overflow-hidden text-xs leading-[15px] whitespace-nowrap">
        <span className={`font-semibold ${over ? "text-over" : ""}`}>
          {shownVal}
        </span>
        <span className="text-[11px] leading-[13px] font-normal text-faint">
          / {shownTgt} {m.unit}
        </span>
      </span>
      <div className="w-[calc(100%-5.5px)]">
        <Bar fraction={frac} color={m.color} size="sm" />
      </div>
    </div>
  );
}

export function MacroStrip({
  vals,
  goal,
}: {
  vals: NutrientVals;
  goal: NutrientVals;
}) {
  const limits: Limit[] = [];
  if (vals.sugar_g != null && (vals.sugar_g > 0 || goal.sugar_g != null)) {
    limits.push({
      label: "Sugar",
      color: "var(--sugar)",
      value: vals.sugar_g,
      target: goal.sugar_g ?? 0,
      unit: "g",
      decimals: 1,
      ceiling: true,
    });
  }
  if (vals.fiber_g != null && (vals.fiber_g > 0 || goal.fiber_g != null)) {
    limits.push({
      label: "Fiber",
      color: "var(--fiber)",
      value: vals.fiber_g,
      target: goal.fiber_g ?? 0,
      unit: "g",
      decimals: 1,
    });
  }
  if (vals.caffeine_mg != null) {
    limits.push({
      label: "Caffeine",
      color: "var(--caffeine)",
      value: vals.caffeine_mg,
      target: goal.caffeine_mg ?? 0,
      unit: "mg",
      decimals: 0,
      ceiling: true,
    });
  }
  if (vals.alcohol_g != null) {
    limits.push({
      label: "Alcohol",
      color: "var(--alcohol)",
      value: vals.alcohol_g,
      target: goal.alcohol_g ?? 0,
      unit: "drinks",
      decimals: 1,
      ceiling: true,
      drinks: true,
    });
  }

  const water = vals.water_ml ?? 0;
  const waterGoal = goal.water_ml ?? 0;
  const waterFrac = waterGoal > 0 ? Math.min(water / waterGoal, 1) : 0;

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex items-center gap-[18px]">
        <Gauge vals={vals} goal={goal} />
        <div className="flex min-w-0 flex-1 flex-col gap-2.5">
          <MacroBar
            label="Protein"
            color="var(--protein)"
            value={vals.protein_g}
            target={goal.protein_g}
            unit="g"
          />
          <MacroBar
            label="Carbs"
            color="var(--carbs)"
            value={vals.carbs_g}
            target={goal.carbs_g}
            unit="g"
          />
          <MacroBar
            label="Fat"
            color="var(--fat)"
            value={vals.fat_g}
            target={goal.fat_g}
            unit="g"
          />
        </div>
      </div>
      {limits.length > 0 ? (
        <div
          className={
            limits.length >= 4
              ? "grid grid-cols-2 gap-2 gap-y-3 @min-[380px]:grid-cols-4 @min-[380px]:gap-y-2"
              : limits.length === 3
                ? "grid grid-cols-3 gap-2"
                : "grid grid-cols-2 gap-2"
          }
        >
          {limits.map((m) => (
            <LimitCell key={m.label} m={m} />
          ))}
        </div>
      ) : null}
      {water > 0 ? (
        <div className="flex items-center gap-2 text-xs leading-[15px]">
          <Dot color="var(--water)" />
          <span className="flex-none text-muted-foreground">Water</span>
          <div className="mr-[27px] min-w-0 flex-1">
            <Bar fraction={waterFrac} color="var(--water)" />
          </div>
          <span className="ml-auto font-semibold whitespace-nowrap">
            {litres(water)} / {litres(waterGoal)} L
          </span>
        </div>
      ) : null}
      <p className="m-0 text-[11px] leading-[13px] text-faint">
        Tap a metric for the meals behind it
      </p>
    </div>
  );
}
