import {
  CardHeader,
  CardShell,
  Dot,
  GroupLabel,
  Pcf,
  qty,
} from "./primitives";

type Tone = "over" | "warn" | "dim";

const ITEMS: {
  name: string;
  amount: number;
  unit: string;
  when: string;
  tone: Tone;
  recipe?: string;
}[] = [
  {
    name: "Salmon",
    amount: 1,
    unit: "lb",
    when: "Tomorrow",
    tone: "over",
    recipe: "Salmon, rice & spinach",
  },
  {
    name: "Baby spinach",
    amount: 0.5,
    unit: "bag",
    when: "2 days",
    tone: "warn",
    recipe: "Salmon, rice & spinach",
  },
  {
    name: "Cooked rice",
    amount: 3,
    unit: "cup",
    when: "3 days",
    tone: "warn",
    recipe: "Salmon, rice & spinach",
  },
  {
    name: "Greek yogurt",
    amount: 12,
    unit: "oz",
    when: "5 days",
    tone: "dim",
  },
];

export function UseSoon() {
  return (
    <CardShell label="A Foodable card listing what in the fridge to use soon and a recipe that uses three of them">
      <CardHeader title="Use soon" meta="4 items" />
      <div>
        {ITEMS.map((item, i) => (
          <div
            key={item.name}
            className={`flex min-w-0 flex-col gap-[3px] py-[9px] ${i < ITEMS.length - 1 ? "border-b border-line" : ""}`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <Dot tone={item.tone} large />
              <span className="min-w-0 truncate text-[13px] leading-4">
                {item.name}
              </span>
              <span className="flex-none text-xs leading-[15px] whitespace-nowrap text-muted-foreground">
                {qty(item.amount, item.unit)}
              </span>
              <span
                className={`ml-auto flex-none text-xs leading-[15px] whitespace-nowrap ${
                  item.tone === "over"
                    ? "text-over"
                    : item.tone === "warn"
                      ? "text-warn"
                      : ""
                }`}
              >
                {item.when}
              </span>
            </div>
            {item.recipe ? (
              <div className="ml-[17px] truncate text-[11px] leading-[13px] text-faint">
                Use in:{" "}
                <b className="font-medium text-muted-foreground">
                  {item.recipe}
                </b>
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <div className="flex flex-col gap-1.5 rounded-[16px] bg-background p-3.5">
        <GroupLabel text="Uses 3 of them" />
        <div className="text-[15px] leading-[18px] font-semibold">
          Salmon, rice & spinach
        </div>
        <div className="flex flex-wrap items-center gap-x-1.5 text-xs leading-[15px] text-muted-foreground">
          <span>25 min</span>
          <span>·</span>
          <span>640 kcal</span>
          <span>·</span>
          <Pcf protein={48} carbs={62} fat={22} />
        </div>
      </div>
    </CardShell>
  );
}
