import { ChevronRight, ListFilter, Plus } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { APP, Label, More, PageHeader, Rows, RoundButton, TopBar } from "./kit";

export type KitchenTab = "fridge" | "groceries" | "usuals";

const TABS: { id: KitchenTab; label: string }[] = [
  { id: "fridge", label: "Fridge" },
  { id: "groceries", label: "Groceries · 12" },
  { id: "usuals", label: "Usuals" },
];

const USE_SOON = [
  { when: "Tomorrow", name: "Baby spinach", qty: "120 g", urgent: true },
  { when: "2 days", name: "Avocado", qty: "2" },
  { when: "2 days", name: "Chicken thighs, boneless skinless", qty: "700 g" },
  { when: "2 days", name: "Salmon fillet", qty: "300 g" },
];

const FRIDGE: { name: string; qty: string; date?: string; soon?: string }[] = [
  { name: "Apples", qty: "5", date: "Jan 3" },
  { name: "Avocado", qty: "2", soon: "2 days" },
  { name: "Baby spinach", qty: "120 g", soon: "Tomorrow" },
  { name: "Bell pepper", qty: "2", date: "Dec 26" },
  { name: "Blueberries", qty: "250 g", date: "Dec 24" },
  { name: "Broccoli", qty: "300 g", date: "Dec 24" },
  { name: "Butter", qty: "200 g", date: "Jan 29" },
  { name: "Carrots", qty: "500 g", date: "Jan 3" },
  { name: "Cheddar", qty: "180 g", date: "Jan 19" },
  { name: "Cottage cheese", qty: "400 g", date: "Dec 26" },
  { name: "Cucumber", qty: "1", date: "Dec 25" },
];

type Line = { name: string; sub?: string; qty: string; done?: boolean };
type Aisle = { title: string; lines: Line[] };

const LEFT: Aisle[] = [
  {
    title: "Produce · Trader Joe's",
    lines: [
      { name: "Organic Baby Spinach", sub: "Baby spinach · usual", qty: "284 g" },
      { name: "Mushrooms", qty: "300 g" },
      { name: "Bell pepper", qty: "3" },
      { name: "Broccoli", qty: "500 g" },
      { name: "Banana", qty: "6", done: true },
    ],
  },
];

const RIGHT: Aisle[] = [
  {
    title: "Dairy & eggs · Trader Joe's",
    lines: [{ name: "Organic Valley Whole Milk", sub: "Whole milk · usual", qty: "1890 ml", done: true }],
  },
  { title: "Bakery · Trader Joe's", lines: [{ name: "Sourdough bread", qty: "1" }] },
  {
    title: "Dairy · Costco",
    lines: [{ name: "Vital Farms Pasture-Raised Large Eggs", sub: "Eggs · usual", qty: "24", done: true }],
  },
  {
    title: "Meat & seafood · Costco",
    lines: [{ name: "Wild Sockeye Salmon Fillets", sub: "Salmon fillet · usual", qty: "680 g" }],
  },
  {
    title: "Household · Costco",
    lines: [
      { name: "Dish soap", qty: "1" },
      { name: "Paper towels", qty: "1" },
    ],
  },
];

const USUALS = [
  ["Almond butter", "Classic Almond Butter · Justin's", "Whole Foods · 454 g"],
  ["Baby spinach", "Organic Baby Spinach · Earthbound Farm", "Trader Joe's · 142 g · on the list"],
  ["Butter", "Unsalted Butter · Kerrygold", "Trader Joe's · 227 g"],
  ["Chickpeas, canned", "Organic Chickpeas · Goya", "Trader Joe's · 439 g"],
  ["Eggs", "Vital Farms Pasture-Raised Large Eggs · Vital Farms", "Whole Foods · 12"],
  ["Greek yogurt", "Fage Total 0% Greek Yogurt · Fage", "Costco · 907 g"],
  ["Olive oil", "California Olive Ranch Extra Virgin · California Olive Ranch", "Costco · 1500 ml"],
  ["Peanut butter", "Natural Creamy Peanut Butter · Smucker's", "Trader Joe's · 454 g"],
];

function Tabs({ tab }: { tab: KitchenTab }) {
  return (
    <div className="mt-5 flex items-center justify-between gap-3 @2xl/app:hidden">
      <div className="flex gap-4 border-b border-line text-[13px]">
        {TABS.map((t) => (
          <span
            key={t.id}
            className={cn(
              "-mb-px border-b-2 pb-2",
              t.id === tab
                ? "border-brand font-medium text-foreground"
                : "border-transparent text-muted-foreground",
            )}
          >
            {t.label}
          </span>
        ))}
      </div>
      {tab === "fridge" ? (
        <RoundButton>
          <Plus className="size-4" aria-hidden />
        </RoundButton>
      ) : (
        <span className="flex items-center gap-2">
          <ListFilter className="size-4" aria-hidden />
          <span className="grid size-9 place-items-center rounded-full border border-line">
            <Plus className="size-4" aria-hidden />
          </span>
        </span>
      )}
    </div>
  );
}

function AddButton({ children }: { children: ReactNode }) {
  return (
    <span className="hidden items-center gap-2 @2xl/app:flex">
      <ListFilter className="size-4" aria-hidden />
      <span className="inline-flex h-9 items-center gap-1.5 rounded-full border border-line bg-panel px-4 text-[13px] font-medium">
        <Plus className="size-3.5" aria-hidden />
        {children}
      </span>
    </span>
  );
}

function Fridge() {
  return (
    <>
      <PageHeader
        title="Kitchen"
        sub="45 items"
        action={
          <span className="hidden @2xl/app:block">
            <RoundButton>
              <Plus className="size-4" aria-hidden />
            </RoundButton>
          </span>
        }
      />
      <Tabs tab="fridge" />
      <div className="mt-7 grid gap-x-12 gap-y-7 @2xl/app:grid-cols-2">
        <section className="min-w-0">
          <Label right={6}>Use soon</Label>
          <div className="mt-3 -mr-4 flex gap-2.5 overflow-hidden @2xl/app:mr-0">
            {USE_SOON.map((u) => (
              <div key={u.name} className="w-[132px] flex-none rounded-2xl bg-raised px-3 py-2.5">
                <div className={cn("text-[11px]", u.urgent ? "text-over" : "text-warn")}>{u.when}</div>
                <div className="mt-1 line-clamp-2 text-[14px] leading-snug font-semibold">{u.name}</div>
                <div className="mt-1 text-[11.5px] text-muted-foreground">{u.qty}</div>
              </div>
            ))}
          </div>
        </section>
        <section className="min-w-0">
          <Label right={19}>Fridge</Label>
          <Rows className="mt-1.5">
            {FRIDGE.map((f) => (
              <li key={f.name} className="flex items-center gap-3 py-[15px]">
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px]">
                    {f.name}
                    <span className="ml-1.5 text-[12.5px] text-muted-foreground">{f.qty}</span>
                  </div>
                  {f.soon ? <div className="mt-0.5 text-[11.5px] text-warn">{f.soon}</div> : null}
                </div>
                {f.date ? <span className="text-[12px] text-muted-foreground">{f.date}</span> : null}
                <More />
              </li>
            ))}
          </Rows>
        </section>
      </div>
    </>
  );
}

function Aisles({ aisles }: { aisles: Aisle[] }) {
  return (
    <div className="min-w-0">
      {aisles.map((a, i) => (
        <section key={a.title} className={cn(i > 0 && "mt-7")}>
          <Label right={a.lines.length}>{a.title}</Label>
          <Rows className="mt-1.5">
            {a.lines.map((l) => (
              <li key={l.name} className="flex items-center gap-3 py-[13px]">
                <span
                  aria-hidden
                  className={cn(
                    "size-[22px] flex-none rounded-full border-[1.5px]",
                    l.done ? "border-brand bg-brand" : "border-muted-foreground/60",
                  )}
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-[15px]">{l.name}</div>
                  {l.sub ? <div className="text-[11.5px] text-muted-foreground">{l.sub}</div> : null}
                </div>
                <span className="text-[12.5px] text-muted-foreground">{l.qty}</span>
                <More />
              </li>
            ))}
          </Rows>
        </section>
      ))}
    </div>
  );
}

function Groceries() {
  return (
    <>
      <PageHeader title="Kitchen" sub="12 to get" action={<AddButton>Add to list</AddButton>} />
      <Tabs tab="groceries" />
      <div className="mt-4 hidden justify-end gap-3 @2xl/app:flex">
        <span className="rounded-2xl bg-raised px-5 py-3 text-[13px] font-medium">Clear checked</span>
        <span className="rounded-2xl bg-raised px-5 py-3 text-[13px] font-medium">
          Put 3 away in the kitchen
        </span>
      </div>
      <div className="mt-7 grid gap-x-12 gap-y-7 @2xl/app:grid-cols-2 @2xl/app:items-start">
        <Aisles aisles={LEFT} />
        <Aisles aisles={RIGHT} />
      </div>
      <div className="sticky bottom-24 z-10 mt-6 flex gap-2.5 text-[13px] font-medium @2xl/app:hidden">
        <span className="rounded-2xl bg-glass px-4 py-3 backdrop-blur-xl">Clear checked</span>
        <span className="flex-1 rounded-2xl bg-glass px-4 py-3 text-center whitespace-nowrap backdrop-blur-xl">
          Put 3 away in the kitchen
        </span>
      </div>
    </>
  );
}

function Usuals() {
  return (
    <div className="mx-auto max-w-[620px]">
      <PageHeader title="Kitchen" sub="12 usuals" action={<AddButton>Add a usual</AddButton>} />
      <Tabs tab="usuals" />
      <section className="mt-7">
        <Label right={12}>Usuals</Label>
        <Rows className="mt-1.5">
          {USUALS.map(([name, product, store]) => (
            <li key={name} className="flex items-center gap-3 py-3.5">
              <div className="min-w-0 flex-1">
                <div className="text-[15px]">
                  {name}
                  <span className="ml-1.5 text-[11.5px] text-muted-foreground">{product}</span>
                </div>
                <div className="mt-0.5 text-[12px] text-muted-foreground">{store}</div>
              </div>
              <ChevronRight className="size-4 flex-none text-muted-foreground" aria-hidden />
            </li>
          ))}
        </Rows>
      </section>
    </div>
  );
}

export function KitchenView({ tab }: { tab: KitchenTab }) {
  return (
    <div className={cn(APP, "px-4 pt-5 pb-8 @2xl/app:px-7 @2xl/app:pt-4")}>
      <TopBar />
      <div className="@2xl/app:pt-7">
        {tab === "fridge" ? <Fridge /> : tab === "groceries" ? <Groceries /> : <Usuals />}
      </div>
    </div>
  );
}
