import { CardHeader, CardShell, GroupLabel, fmt } from "./primitives";
import { MacroStrip } from "./strip";

// 9–15 Jul calories, summing to 7 × 2,076. Shape matches the reference chart:
// slight rise, dip, peak just over goal, then settle back to the goal line.
const DAYS = [1985, 2190, 1895, 2320, 2050, 1920, 2172];
const GOAL_KCAL = 2200;
const AVG = Math.round(DAYS.reduce((a, b) => a + b, 0) / DAYS.length);

const AVERAGES = {
  calories: 2076,
  protein_g: 145,
  carbs_g: 228,
  fat_g: 62,
  sugar_g: 58.1,
  fiber_g: 27.4,
  caffeine_mg: 165,
  alcohol_g: 8.4,
  water_ml: 1800,
};

const GOALS = {
  calories: GOAL_KCAL,
  protein_g: 160,
  carbs_g: 220,
  fat_g: 70,
  sugar_g: 45,
  fiber_g: 30,
  caffeine_mg: 400,
  alcohol_g: 19.6,
  water_ml: 2500,
};

function CalorieChart() {
  const W = 480;
  const H = 54;
  const padL = 8;
  const padR = 8;
  const padT = 6;
  const padB = 4;
  const n = DAYS.length;
  const maxV = Math.max(...DAYS, GOAL_KCAL, 1) * 1.15;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;
  const base = padT + plotH;
  const x = (i: number) => padL + (plotW * i) / (n - 1);
  const y = (v: number) => padT + plotH - (v / maxV) * plotH;
  const pts = DAYS.map((v, i) => [x(i), y(v)] as const);
  const line = pts
    .map((p, i) => `${i ? "L" : "M"}${p[0].toFixed(1)} ${p[1].toFixed(1)}`)
    .join(" ");
  const area =
    `M${pts[0][0].toFixed(1)} ${base} ` +
    pts.map((p) => `L${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(" ") +
    ` L${pts[n - 1][0].toFixed(1)} ${base} Z`;
  const gy = y(GOAL_KCAL).toFixed(1);

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-baseline gap-2">
        <span className="text-[11px] leading-[13px] font-semibold tracking-[0.9px] text-faint uppercase">
          Calories / day
        </span>
        <span className="ml-auto text-[11px] leading-[13px] text-faint">
          avg {fmt(AVG, 0)} · goal {fmt(GOAL_KCAL, 0)}
        </span>
      </div>
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Calories per day over the selected range"
      >
        <line
          x1={padL}
          y1={base}
          x2={W - padR}
          y2={base}
          stroke="var(--line)"
        />
        <line
          x1={padL}
          y1={gy}
          x2={W - padR}
          y2={gy}
          stroke="var(--text-3)"
          strokeDasharray="3 3"
        />
        <path d={area} fill="var(--kcal)" opacity="0.16" />
        <path
          d={line}
          fill="none"
          stroke="var(--kcal)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {pts.map((p, i) => (
          <circle
            key={i}
            cx={p[0].toFixed(1)}
            cy={p[1].toFixed(1)}
            r="2.2"
            fill="var(--kcal)"
          />
        ))}
      </svg>
    </div>
  );
}

export function NutritionSummary() {
  return (
    <CardShell label="A Foodable card summarising the week's calories and macros">
      <CardHeader
        title="Nutrition summary"
        meta={"9–15 Jul · 7 days logged"}
      />
      <CalorieChart />
      <GroupLabel text="Daily average · logged days" />
      <MacroStrip vals={AVERAGES} goal={GOALS} />
    </CardShell>
  );
}
