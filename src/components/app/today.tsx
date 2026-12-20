import { ChevronRight, Plus } from "lucide-react";

import { cn } from "@/lib/utils";

import { APP, Gauge, Label, Macros, MacroBar, More, PageHeader, TopBar } from "./kit";

const WEEK = [
  ["S", 20],
  ["M", 21],
  ["T", 22],
  ["W", 23],
  ["T", 24],
  ["F", 25],
  ["S", 26],
] as const;

const MEALS = [
  {
    name: "Breakfast",
    kcal: 430,
    items: [{ food: "Avocado toast with two poached eggs", kcal: 430, p: 20, c: 33, f: 25 }],
  },
  {
    name: "Lunch",
    kcal: 480,
    items: [{ food: "Lentil soup with crusty bread", kcal: 480, p: 24, c: 70, f: 10 }],
  },
  { name: "Dinner", kcal: null, items: [] },
  {
    name: "Snacks",
    kcal: 290,
    items: [
      { food: "Flat white", kcal: 120, p: 6, c: 10, f: 6 },
      { food: "A handful of almonds", kcal: 170, p: 6, c: 6, f: 15 },
    ],
  },
];

export function TodayView() {
  return (
    <div className={cn(APP, "px-4 pt-5 pb-8 @2xl/app:px-7 @2xl/app:pt-4")}>
      <TopBar />
      <div className="grid gap-x-12 @2xl/app:grid-cols-2 @2xl/app:pt-7">
        <div>
          <PageHeader title="Sunday" sub="20 December · Lean & steady · 45-day streak" />

          <div className="mt-5 grid grid-cols-7 text-center text-[11px] text-faint">
            {WEEK.map(([letter, day], i) => (
              <span key={day} className="grid justify-items-center gap-1.5">
                {letter}
                <i
                  className={cn(
                    "grid size-[30px] place-items-center rounded-full text-[14px] not-italic",
                    i === 0 ? "bg-foreground text-background" : "text-muted-foreground",
                  )}
                >
                  {day}
                </i>
                <em className={cn("size-1 rounded-full", i === 0 ? "bg-kcal" : "")} />
              </span>
            ))}
          </div>

          <Gauge
            className="mt-4 max-w-[220px]"
            goal={2100}
            parts={[
              { value: 224, color: "var(--protein)" },
              { value: 476, color: "var(--carbs)" },
              { value: 504, color: "var(--fat)" },
            ]}
          >
            <b className="block font-heading text-[40px] leading-none font-bold tracking-tight">900</b>
            <span className="mt-1 block text-[11px] text-muted-foreground">kcal left of 2,100</span>
          </Gauge>

          <div className="mt-3 grid grid-cols-3 gap-3.5">
            <MacroBar name="Protein" value={56} goal={140} color="var(--protein)" bg="bg-track" />
            <MacroBar name="Carbs" value={119} goal={230} color="var(--carbs)" bg="bg-track" />
            <MacroBar name="Fat" value={56} goal={70} color="var(--fat)" bg="bg-track" />
          </div>

          <div className="mt-3.5 flex items-center gap-x-3.5 gap-y-1 border-y border-line py-2.5 text-[11.5px] text-muted-foreground">
            <span className="flex items-center gap-1.5 whitespace-nowrap">
              <span className="size-1.5 rounded-full bg-water" />
              1.6 / 2.5 L
            </span>
            <span className="whitespace-nowrap">Fiber 27 g</span>
            <span className="whitespace-nowrap">Sugar 21 g</span>
            <span className="truncate">Caffeine 130 mg</span>
            <ChevronRight className="ml-auto size-4 flex-none" aria-hidden />
          </div>
        </div>

        <div className="mt-6 @2xl/app:mt-0">
          {MEALS.map((m) => (
            <section key={m.name} className="mb-6 @2xl/app:mb-7">
              <Label right={m.kcal ?? undefined}>{m.name}</Label>
              <ul className="mt-2 border-b border-line">
                {m.items.length === 0 ? (
                  <li className="flex items-center justify-between py-3 text-[15px]">
                    Nothing yet
                    <span className="grid size-8 place-items-center rounded-full bg-raised">
                      <Plus className="size-4" aria-hidden />
                    </span>
                  </li>
                ) : (
                  m.items.map((it) => (
                    <li
                      key={it.food}
                      className="flex items-center gap-3 border-t border-line py-3 first:border-t-0"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-[15px]">{it.food}</div>
                        <Macros p={it.p} c={it.c} f={it.f} />
                      </div>
                      <span className="text-[13px] text-muted-foreground">{it.kcal}</span>
                      <More />
                    </li>
                  ))
                )}
              </ul>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
