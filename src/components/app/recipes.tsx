import { ChevronLeft, ChevronRight, ListFilter, MoreHorizontal, Search, Star, Users } from "lucide-react";

import { cn } from "@/lib/utils";

import { APP, Label, Macros, PageHeader, Rows, TopBar } from "./kit";

const RECIPES = [
  { name: "Chickpea Coconut Curry", meta: "Missing 2 · Ginger, Baby spinach", p: 18, c: 92, f: 28 },
  { name: "Overnight Oats with Banana", meta: "1 serving · 5 min", p: 19, c: 77, f: 21 },
  { name: "Salmon Poke Bowl", meta: "Missing 2 · Sesame oil, Ginger", p: 47, c: 83, f: 39 },
  { name: "Sheet-Pan Lemon Chicken & Veg", meta: "Missing 1 · Broccoli", p: 40, c: 32, f: 18 },
  { name: "Turkey Meatball Spaghetti", meta: "4 servings · 50 min", p: 44, c: 76, f: 20 },
  { name: "Veggie Omelette", meta: "1 serving · 13 min", p: 36, c: 54, f: 31 },
];

export function RecipesView() {
  return (
    <div className={cn(APP, "px-4 pt-5 pb-8 @2xl/app:px-7 @2xl/app:pt-4")}>
      <TopBar />
      <div className="mx-auto max-w-[620px] @2xl/app:pt-7">
        <PageHeader title="Recipes" sub="6 saved" />
        <div className="mt-5 flex h-[46px] w-full items-center gap-2.5 rounded-2xl border border-line bg-raised/70 px-3.5 text-[14px] text-faint @2xl/app:w-[310px]">
          <Search className="size-[17px] flex-none" aria-hidden />
          <span className="flex-1 truncate">Search recipes or paste a link</span>
          <ListFilter className="size-4 flex-none text-foreground" aria-hidden />
        </div>
        <section className="mt-7">
          <Label right={6}>All recipes</Label>
          <Rows className="mt-1.5">
            {RECIPES.map((r) => (
              <li key={r.name} className="flex items-start gap-3.5 py-3.5">
                <Star className="mt-2 size-[18px] flex-none text-muted-foreground" aria-hidden />
                <div className="min-w-0">
                  <div className="truncate text-[15px]">{r.name}</div>
                  <div className="mt-0.5 truncate text-[12px] text-muted-foreground">{r.meta}</div>
                  <Macros p={r.p} c={r.c} f={r.f} />
                </div>
              </li>
            ))}
          </Rows>
          <p className="mt-6 text-[12.5px] font-semibold text-brand-text">
            <span className="mr-1.5 text-[9px]">▶</span>
            Import from another Foodable
          </p>
        </section>
      </div>
    </div>
  );
}

const INGREDIENTS = [
  { name: "Chickpeas, canned · Organic Chickpeas", qty: "480 g", sub: "Pantry · expires Aug 11" },
  { name: "Coconut milk", qty: "400 ml", sub: "Pantry · expires May 3" },
  { name: "Yellow onion", qty: "1", sub: "Pantry · expires Jan 9" },
  { name: "Garlic", qty: "3", sub: "Pantry · expires Jan 10" },
  { name: "Red curry paste", qty: "40 g", sub: "Pantry · expires Apr 19" },
  { name: "Ginger", qty: "15 g", sub: "Not in stock", out: true },
  { name: "Baby spinach · Organic Baby Spinach", qty: "150 g", sub: "Fridge · expires Dec 21 · On the list" },
  { name: "Basmati rice", qty: "380 g", sub: "Pantry" },
  { name: "Olive oil", qty: "15 ml", sub: "Pantry" },
];

const STEPS = [
  "Soften the onion and garlic in a splash of oil for 5 minutes.",
  "Stir in the curry paste and ginger and cook for a minute.",
  "Add the chickpeas and coconut milk; simmer 15 minutes.",
  "Fold in the spinach until just wilted.",
  "Serve over steamed basmati rice.",
];

const PER_SERVING = [
  ["kcal", "678", "bg-kcal"],
  ["Protein", "18 g", "bg-protein"],
  ["Carbs", "92 g", "bg-carbs"],
  ["Fat", "28 g", "bg-fat"],
];

export function RecipeDetailView() {
  return (
    <div className={cn(APP, "px-4 pt-5 pb-8 @2xl/app:px-7 @2xl/app:pt-4")}>
      <TopBar />
      <div className="@2xl/app:pt-5">
        <div className="flex items-center justify-between">
          <span className="grid size-9 place-items-center rounded-full bg-raised">
            <ChevronLeft className="size-4" aria-hidden />
          </span>
          <span className="grid size-9 place-items-center rounded-full bg-raised">
            <MoreHorizontal className="size-4" aria-hidden />
          </span>
        </div>
        <div className="mt-4 hidden justify-end gap-2.5 text-[13px] font-semibold @2xl/app:flex">
          <span className="rounded-full bg-raised px-4 py-2.5">Log</span>
          <span className="rounded-full bg-brand px-4 py-2.5 text-on-brand">Cook</span>
        </div>
        <div className="grid gap-x-12 @2xl/app:mt-4 @2xl/app:grid-cols-2">
          <div className="min-w-0">
            <h2 className="mt-5 text-[26px] leading-tight font-bold @2xl/app:mt-2 @2xl/app:text-[28px]">
              Chickpea Coconut Curry
            </h2>
            <p className="mt-1 text-[12px] text-muted-foreground">4 servings · 35 min</p>
            <p className="mt-5 flex items-center gap-2 text-[13px] font-semibold text-brand-text">
              <Users className="size-4" aria-hidden />
              Per serving · Maya
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 @lg/app:grid-cols-4">
              {PER_SERVING.map(([l, v, dot]) => (
                <div key={l} className="rounded-xl border border-line px-3 py-2.5">
                  <div className="flex items-center gap-1.5 text-[11.5px] text-muted-foreground">
                    <span className={cn("size-1.5 rounded-full", dot)} />
                    {l}
                  </div>
                  <div className="mt-1 text-[16px] font-semibold">{v}</div>
                </div>
              ))}
            </div>
            <p className="mt-3 text-[11.5px] text-muted-foreground">1 portion for you</p>

            <Label
              className="mt-8"
              right={
                <>
                  <span className="mr-3 text-muted-foreground">9</span>
                  <span className="font-semibold text-brand-text">Add ingredient</span>
                </>
              }
            >
              Ingredients
            </Label>
            <Rows className="mt-1.5">
              {INGREDIENTS.map((i) => (
                <li key={i.name} className="flex items-center gap-3 py-3">
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-[15px]">
                      {i.name}
                      <span className="ml-1.5 text-[12px] text-muted-foreground">{i.qty}</span>
                    </div>
                    <div className={cn("text-[12px]", i.out ? "text-warn" : "text-muted-foreground")}>
                      {i.sub}
                    </div>
                  </div>
                  <ChevronRight className="size-4 flex-none" aria-hidden />
                </li>
              ))}
            </Rows>
          </div>

          <div className="mt-8 min-w-0 @2xl/app:mt-[118px]">
            <Label>Steps</Label>
            <ol className="mt-3">
              {STEPS.map((t, i) => (
                <li key={t} className="flex gap-2.5 border-b border-line py-[15px] text-[14.5px] first:pt-3">
                  <span className="text-[12px] text-muted-foreground">{i + 1}</span>
                  {t}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="sticky bottom-10 z-10 mt-6 grid grid-cols-2 gap-2.5 text-center text-[14px] font-semibold @2xl/app:hidden">
          <span className="rounded-full bg-glass py-3.5 backdrop-blur-xl">Log</span>
          <span className="rounded-full bg-brand py-3.5 text-on-brand">Cook</span>
        </div>
      </div>
    </div>
  );
}
