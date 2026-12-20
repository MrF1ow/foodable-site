import type { ComponentType } from "react";

import { GroceryList } from "./grocery-list";
import { MealLogged } from "./meal-logged";
import { NutritionSummary } from "./nutrition-summary";
import { RestockNudge } from "./restock-nudge";
import { Trends } from "./trends";
import { UseSoon } from "./use-soon";

export const CARDS: Record<string, ComponentType> = {
  "grocery-list": GroceryList,
  "use-soon": UseSoon,
  "meal-logged": MealLogged,
  "nutrition-summary": NutritionSummary,
  "restock-nudge": RestockNudge,
  trends: Trends,
};
