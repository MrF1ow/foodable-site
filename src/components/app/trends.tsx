import { Calendar } from "lucide-react";

import { cn } from "@/lib/utils";

import { APP, Label, PageHeader, TopBar } from "./kit";

const RANGES = ["7 days", "30 days", "90 days", "365 days"];

const STATS = [
  ["1,915", "Avg kcal"],
  ["104 g", "Avg protein"],
  ["30", "Logged days"],
  ["45 days", "Streak"],
];

const AVERAGES = [
  ["Calories", "1,915", "2,100"],
  ["Protein", "104 g", "140 g"],
  ["Carbs", "205 g", "230 g"],
  ["Fat", "75 g", "70 g"],
];

const BARS = [
  0.918, 0.826, 0.836, 0.863, 0.909, 0.799, 0.9, 0.799, 0.854, 0.89, 0.826, 0.881, 0.909, 0.781,
  0.881, 0.918, 1, 0.9, 1, 1, 1, 0.9, 0.9, 1, 1, 0.845, 0.918, 0.836, 1, 0.557,
];

const WEIGHT =
  "M0 2 L5 2.5 L12 4.5 L19 6 L27 7.5 L35 8 L44 12 L50 14.5 L58 15 L66 17 L73 19 L79 19 L88 25 L92 30 L96 33 L100 36";

export function TrendsView() {
  return (
    <div className={cn(APP, "px-4 pt-5 pb-8 @2xl/app:px-7 @2xl/app:pt-4")}>
      <TopBar />
      <div className="@2xl/app:pt-7">
        <PageHeader title="Trends" sub="Last 30 days" />
        <div className="mt-6 flex gap-5 overflow-hidden border-b border-line text-[13px]">
          {RANGES.map((r, i) => (
            <span
              key={r}
              className={cn(
                "-mb-px flex-none border-b-2 pb-2",
                i === 1 ? "border-brand font-medium text-foreground" : "border-transparent text-muted-foreground",
              )}
            >
              {r}
            </span>
          ))}
        </div>

        <div className="mt-4 grid gap-x-12 gap-y-7 @2xl/app:grid-cols-2">
          <div className="min-w-0">
            <div className="grid grid-cols-2 gap-2.5">
              {STATS.map(([v, l]) => (
                <div key={l} className="rounded-2xl bg-panel px-3.5 py-3 shadow-[0_1px_2px_rgb(0_0_0/.04)] dark:bg-raised/70 dark:shadow-none">
                  <div className="text-[16px] font-semibold">{v}</div>
                  <div className="mt-0.5 text-[11.5px] text-muted-foreground">{l}</div>
                </div>
              ))}
            </div>
            <Label className="mt-8">Averages</Label>
            <table className="mt-4 w-full text-[14px]">
              <thead>
                <tr className="text-right text-[10px] tracking-wider text-muted-foreground uppercase">
                  <th className="pb-2.5" />
                  <th className="pb-2.5 font-normal">Avg</th>
                  <th className="w-20 pb-2.5 font-normal">Goal</th>
                </tr>
              </thead>
              <tbody>
                {AVERAGES.map(([n, a, g]) => (
                  <tr key={n} className="border-t border-line">
                    <td className="py-3">{n}</td>
                    <td className="py-3 text-right text-[12.5px] text-muted-foreground">{a}</td>
                    <td className="py-3 text-right text-[12.5px] text-muted-foreground">{g}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="min-w-0 @2xl/app:pt-4">
            <Label>Calories by day</Label>
            <div className="mt-4 flex h-[110px] items-end gap-[3px]">
              {BARS.map((h, i) => (
                <i key={i} className="flex-1 rounded-full bg-brand" style={{ height: `${h * 100}%` }} />
              ))}
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-muted-foreground">
              <span>Nov 21</span>
              <span>Dec 20</span>
            </div>

            <Label className="mt-7">Weight</Label>
            <div className="mt-3 flex items-baseline justify-between">
              <b className="text-[20px] font-semibold">156.9 lb</b>
              <span className="text-[12px] text-muted-foreground">↓ 4.4 this month</span>
            </div>
            <svg viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden className="mt-3 h-[84px] w-full overflow-visible">
              <path d={WEIGHT} fill="none" stroke="var(--brand)" strokeWidth="2" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="mt-4 flex items-center gap-3 border-b border-line pb-3.5 text-[14px]">
              <Calendar className="size-[17px]" aria-hidden />
              Go to a day
              <span className="ml-auto text-[12px] text-muted-foreground">Sun 20 Dec</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
