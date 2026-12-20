import { CardHeader, CardShell, Dot, qty } from "./primitives";

const ROWS: {
  name: string;
  product: string;
  reason: string;
  amount: number;
  unit: string;
  low?: boolean;
}[] = [
  {
    name: "Eggs",
    product: "Vital Farms large",
    reason: "2 left, below 6",
    amount: 24,
    unit: "each",
    low: true,
  },
  {
    name: "Milk",
    product: "Kirkland 2%",
    reason: "weekly, last bought 7 days ago",
    amount: 1,
    unit: "gal",
  },
  {
    name: "Chicken thighs",
    product: "Kirkland boneless",
    reason: "every 2 weeks, last bought 14 days ago",
    amount: 4,
    unit: "lb",
  },
];

export function RestockNudge() {
  return (
    <CardShell label="A Foodable card suggesting usual items to restock, with a button to add them to the Costco list">
      <CardHeader title="Restock" meta="Sunday · Costco" />
      <div>
        {ROWS.map((row, i) => (
          <div
            key={row.name}
            className={`flex min-w-0 items-start gap-2.5 py-1.5 ${i < ROWS.length - 1 ? "border-b border-line" : ""}`}
          >
            <Dot tone={row.low ? "warn" : "dim"} large className="mt-1.5" />
            <div className="flex min-w-0 flex-1 flex-col gap-0.5">
              <span className="truncate text-[15px] leading-[18px]">
                {row.name}
              </span>
              <span
                className={`text-[13px] leading-4 ${row.low ? "text-warn" : "text-faint"}`}
              >
                {row.product} · {row.reason}
              </span>
            </div>
            <span className="flex-none self-center text-sm leading-[18px] whitespace-nowrap text-muted-foreground">
              {qty(row.amount, row.unit)}
            </span>
          </div>
        ))}
      </div>
      <div className="mt-1.5">
        <span className="flex h-[38px] items-center justify-center rounded-full bg-brand px-4 text-[13px] font-semibold text-on-brand">
          Add 3 to the Costco list
        </span>
      </div>
    </CardShell>
  );
}
