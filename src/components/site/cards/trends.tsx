import { AVERAGE_GOAL_AT, barFill, macroRings, type MacroKey } from "./geometry";
import { Bar, CardHeader, CardShell, Dot, fmt, GroupLabel } from "./primitives";

const GOALS = { protein_g: 160, carbs_g: 220, fat_g: 70, calories: 2200 };

const STROKE: Record<MacroKey, string> = {
  protein: "var(--protein)",
  carbs: "var(--carbs)",
  fat: "var(--fat)",
};

// 30 calendar days ending Wed 15 Jul 2026. First 23 unlogged; last 7 match
// the week in the nutrition-summary reference (averages 34 / 53 / 15 / 485
// over all 30 days, 7-day streak, 23% logged).
const WEEK: { p: number; c: number; f: number; cal: number }[] = [
  { p: 138, c: 210, f: 58, cal: 1985 },
  { p: 152, c: 238, f: 70, cal: 2190 },
  { p: 132, c: 198, f: 54, cal: 1895 },
  { p: 160, c: 248, f: 74, cal: 2320 },
  { p: 144, c: 224, f: 62, cal: 2050 },
  { p: 140, c: 216, f: 60, cal: 1920 },
  { p: 154, c: 256, f: 72, cal: 2190 },
];

const INITIALS = ["T", "W", "T", "F", "S", "S", "M", "T", "W", "T", "F", "S", "S", "M", "T", "W", "T", "F", "S", "S", "M", "T", "W", "T", "F", "S", "S", "M", "T", "W"];

type Day = {
  label: string;
  protein_g: number;
  carbs_g: number;
  fat_g: number;
  logged: boolean;
};

const DAYS: Day[] = INITIALS.map((label, i) => {
  const w = i >= 23 ? WEEK[i - 23] : null;
  return {
    label,
    protein_g: w?.p ?? 0,
    carbs_g: w?.c ?? 0,
    fat_g: w?.f ?? 0,
    logged: !!w,
  };
});

function avg(key: "protein_g" | "carbs_g" | "fat_g" | "cal"): number {
  const sum = WEEK.reduce(
    (a, d) => a + (key === "cal" ? d.cal : d[key === "protein_g" ? "p" : key === "carbs_g" ? "c" : "f"]),
    0,
  );
  return sum / 30;
}

function Ring({ day, on }: { day: Day; on: boolean }) {
  const r = macroRings({
    protein: { value: day.protein_g, goal: GOALS.protein_g },
    carbs: { value: day.carbs_g, goal: GOALS.carbs_g },
    fat: { value: day.fat_g, goal: GOALS.fat_g },
  });
  return (
    <div
      className={`flex min-w-0 flex-col items-center gap-[5px] rounded-xl py-1.5 text-[11px] leading-[13px] ${on ? "bg-background text-foreground" : "text-faint"}`}
    >
      <svg
        width={r.box.width}
        height={r.box.height}
        viewBox={`0 0 ${r.box.width} ${r.box.height}`}
        className="block shrink-0 overflow-visible"
        style={{
          width: "100%",
          maxWidth: r.box.width,
          height: "auto",
          aspectRatio: `${r.box.width} / ${r.box.height}`,
        }}
        aria-hidden="true"
      >
        {r.rings.map((ring) => (
          <g key={ring.key}>
            <path
              d={ring.track.d}
              fill="none"
              stroke="var(--track)"
              strokeWidth={r.stroke}
              strokeLinecap="round"
            />
            {ring.fill ? (
              <path
                d={ring.fill.d}
                fill="none"
                stroke={STROKE[ring.key]}
                strokeWidth={r.stroke}
                strokeLinecap="round"
              />
            ) : null}
          </g>
        ))}
      </svg>
      <span>{day.label}</span>
    </div>
  );
}

function AvgRow({
  label,
  color,
  value,
  target,
  last,
}: {
  label: string;
  color: string;
  value: number;
  target: number;
  last?: boolean;
}) {
  const f = barFill(value, target, { goalAt: AVERAGE_GOAL_AT });
  return (
    <div
      className={`flex items-center gap-2.5 py-[9px] ${last ? "" : "border-b border-line"}`}
    >
      <span className="w-16 flex-none truncate text-[13px] leading-4">
        {label}
      </span>
      <div className="max-w-[190px] min-w-0 flex-1">
        <Bar fraction={f.fraction} color={color} goalAt={f.goalMarker ?? undefined} />
      </div>
      <span className="ml-auto flex-none text-xs leading-[15px] whitespace-nowrap text-muted-foreground">
        {fmt(value, 0)} / {fmt(target, 0)}
      </span>
    </div>
  );
}

export function Trends() {
  return (
    <CardShell label="A Foodable card showing 30 days of macro gauges, averages and the logging streak">
      <CardHeader
        title="Trends"
        end={
          <div
            className="ml-auto inline-flex flex-none gap-0.5 rounded-full border border-line bg-background p-[3px]"
            role="group"
            aria-label="Trend window"
          >
            {["7d", "14d", "30d"].map((r) => (
              <span
                key={r}
                className={`rounded-full px-[9px] py-[3px] text-xs leading-[15px] ${
                  r === "30d"
                    ? "bg-foreground text-background"
                    : "text-muted-foreground"
                }`}
              >
                {r}
              </span>
            ))}
          </div>
        }
      />
      <div
        className="grid gap-0.5"
        style={{ gridTemplateColumns: "repeat(15, minmax(0, 1fr))" }}
      >
        {DAYS.map((day, i) => (
          <Ring key={i} day={day} on={i === DAYS.length - 1} />
        ))}
      </div>
      <div className="flex justify-center gap-3.5">
        <span className="flex items-center gap-[5px] text-[11px] leading-[13px] text-muted-foreground">
          <Dot color="var(--protein)" />
          Protein
        </span>
        <span className="flex items-center gap-[5px] text-[11px] leading-[13px] text-muted-foreground">
          <Dot color="var(--carbs)" />
          Carbs
        </span>
        <span className="flex items-center gap-[5px] text-[11px] leading-[13px] text-muted-foreground">
          <Dot color="var(--fat)" />
          Fat
        </span>
      </div>
      <div className="flex flex-col gap-0.5">
        <GroupLabel text="30-day average · all days" />
        <div>
          <AvgRow
            label="Protein"
            color="var(--protein)"
            value={avg("protein_g")}
            target={GOALS.protein_g}
          />
          <AvgRow
            label="Carbs"
            color="var(--carbs)"
            value={avg("carbs_g")}
            target={GOALS.carbs_g}
          />
          <AvgRow
            label="Fat"
            color="var(--fat)"
            value={avg("fat_g")}
            target={GOALS.fat_g}
          />
          <AvgRow
            label="Calories"
            color="var(--kcal)"
            value={avg("cal")}
            target={GOALS.calories}
            last
          />
        </div>
      </div>
      <div className="flex flex-wrap items-baseline gap-[5px]">
        <span className="text-xl leading-6 font-semibold">7</span>
        <span className="text-xs leading-[15px] text-muted-foreground">
          day streak ·
        </span>
        <span className="text-xl leading-6 font-semibold">23%</span>
        <span className="text-xs leading-[15px] text-muted-foreground">
          days logged
        </span>
      </div>
    </CardShell>
  );
}
