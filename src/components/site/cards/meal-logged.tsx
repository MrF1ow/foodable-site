import { CardHeader, CardShell, Pcf } from "./primitives";
import { MacroStrip } from "./strip";

const MEAL = {
  name: "Grilled chicken salad",
  calories: 520,
  protein_g: 42,
  carbs_g: 28,
  fat_g: 22,
};

const TOTALS = {
  calories: 1850,
  protein_g: 120,
  carbs_g: 190,
  fat_g: 62,
  sugar_g: 61.3,
  fiber_g: 24.6,
  caffeine_mg: 470,
  alcohol_g: null,
  water_ml: 1500,
};

const GOALS = {
  calories: 2200,
  protein_g: 160,
  carbs_g: 220,
  fat_g: 70,
  sugar_g: 45,
  fiber_g: 30,
  caffeine_mg: 400,
  alcohol_g: null,
  water_ml: 2500,
};

export function MealLogged() {
  return (
    <CardShell label="A Foodable card confirming the grilled chicken salad was logged, with calories and macros left">
      <CardHeader title="Logged to lunch" meta="15 Jul" />
      <div className="flex items-center gap-1">
        <div className="flex min-w-0 flex-1 flex-col gap-[3px]">
          <span className="truncate text-[15px] leading-[18px]">
            {MEAL.name}
          </span>
          <Pcf
            protein={MEAL.protein_g}
            carbs={MEAL.carbs_g}
            fat={MEAL.fat_g}
          />
        </div>
        <span className="text-[22px] leading-[26px] font-semibold whitespace-nowrap">
          +{MEAL.calories}
        </span>
        <span className="text-xs leading-[15px] text-muted-foreground">
          kcal
        </span>
      </div>
      <hr className="m-0 h-px border-0 bg-[var(--line)]" />
      <MacroStrip vals={TOTALS} goal={GOALS} />
    </CardShell>
  );
}
