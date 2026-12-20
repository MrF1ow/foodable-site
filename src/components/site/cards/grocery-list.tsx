import {
  CardHeader,
  CardShell,
  CheckMark,
  GroupLabel,
  Note,
  Tag,
  qty,
} from "./primitives";

type Line = {
  name: string;
  amount: number;
  unit: string;
  usual?: boolean;
  checked?: boolean;
  have?: string;
};

const COSTCO: { label: string; lines: Line[] }[] = [
  {
    label: "Dairy & eggs",
    lines: [
      { name: "Kirkland 2% milk", amount: 1, unit: "gal", usual: true },
      { name: "Vital Farms large eggs", amount: 24, unit: "each", usual: true },
    ],
  },
  {
    label: "Pantry",
    lines: [
      {
        name: "Jasmine rice",
        amount: 5,
        unit: "lb",
        have: "already have: have 1 lb, need 4 lb",
      },
      {
        name: "California Olive Ranch",
        amount: 1,
        unit: "bottle",
        usual: true,
        checked: true,
      },
    ],
  },
];

export function GroceryList() {
  return (
    <CardShell label="A Foodable grocery card showing the Costco list sorted by aisle">
      <CardHeader title="Groceries" meta="4 to get" />
      <div className="flex flex-wrap gap-1.5">
        <span className="inline-flex items-baseline gap-1 rounded-full bg-foreground px-2.5 py-1 text-xs leading-[15px] text-background">
          Costco <span>3</span>
        </span>
        <span className="inline-flex items-baseline gap-1 rounded-full border border-line bg-background px-2.5 py-1 text-xs leading-[15px]">
          Trader Joe&apos;s <span className="text-faint">1</span>
        </span>
      </div>
      <div className="flex flex-col gap-3">
        {COSTCO.map((sec, si) => (
          <div key={sec.label} className="flex flex-col gap-0.5">
            <GroupLabel text={sec.label} />
            <div>
              {sec.lines.map((line, li) => {
                const last =
                  si === COSTCO.length - 1 && li === sec.lines.length - 1;
                return (
                  <div
                    key={line.name}
                    className={last ? undefined : "border-b border-line"}
                  >
                    <div className="flex min-w-0 items-center gap-2.5 py-[9px]">
                      <CheckMark on={!!line.checked} />
                      <span
                        className={`min-w-0 truncate text-[13px] leading-4 ${line.checked ? "text-faint line-through" : ""}`}
                      >
                        {line.name}
                      </span>
                      {line.usual ? <Tag>usual</Tag> : null}
                      <span className="ml-auto flex-none text-xs leading-[15px] whitespace-nowrap text-muted-foreground">
                        {qty(line.amount, line.unit)}
                      </span>
                    </div>
                    {line.have ? (
                      <p className="-mt-[3px] mb-0 pb-2 pl-[30px] text-[11px] leading-[13px] text-faint">
                        {line.have}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      <Note>Tick items off here or in the app.</Note>
    </CardShell>
  );
}
