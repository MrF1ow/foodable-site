// The MCP tool inventory behind the numbers on the page. It is the live
// `tools/list` of MrF1ow/foodable at main 606017b1: 104 tools, 100 on by
// default and 4 behind the `mcp-share-links` flag. Re-pull it from the main
// repo (apps/api/tests/snapshots/tools-list.snapshot.json lists the names)
// before changing a count anywhere on the page.

export type McpTool = {
  name: string;
  /** Only reads. Every other tool changes something. */
  readOnly?: true;
  /** Marked destructive: it deletes or overwrites. */
  destructive?: true;
  /** Returns one of the in-chat cards (a `ui://widget/v2/*` template). */
  card?: true;
  /** Off until this feature flag is switched on. */
  flag?: "mcp-share-links";
};

export type McpToolGroup = { id: string; title: string; tools: McpTool[] };

export const MCP_TOOL_GROUPS: McpToolGroup[] = [
  {
    id: "meals",
    title: "Meals & nutrition",
    tools: [
      { name: "log_meal", card: true },
      { name: "start_meal_import", readOnly: true, card: true },
      { name: "bulk_import_meals" },
      { name: "get_meals", readOnly: true },
      { name: "search_meals", readOnly: true },
      { name: "get_nutrition_summary", readOnly: true, card: true },
      { name: "delete_meal", destructive: true },
      { name: "update_meal", card: true },
      { name: "get_weight_trends", readOnly: true, card: true },
      { name: "get_trends", readOnly: true, card: true },
      { name: "get_meal_patterns", readOnly: true },
      { name: "export_all_data" },
    ],
  },
  {
    id: "goals",
    title: "Goals",
    tools: [
      { name: "set_nutrition_goals" },
      { name: "get_goal_progress", readOnly: true, card: true },
    ],
  },
  {
    id: "body",
    title: "Water & weight",
    tools: [
      { name: "log_water" },
      { name: "get_water", readOnly: true },
      { name: "delete_water", destructive: true },
      { name: "log_weight" },
      { name: "get_weight", readOnly: true },
      { name: "update_weight" },
      { name: "delete_weight", destructive: true },
    ],
  },
  {
    id: "profile",
    title: "Profile & display",
    tools: [
      { name: "set_weight_unit" },
      { name: "set_widget_display" },
      { name: "set_alcohol_tracking" },
      { name: "get_profile", readOnly: true },
      { name: "set_timezone" },
      { name: "get_current_time", readOnly: true },
    ],
  },
  {
    id: "fridge",
    title: "Fridge & pantry",
    tools: [
      { name: "get_fridge", readOnly: true, card: true },
      { name: "add_fridge_location" },
      { name: "delete_fridge_location", destructive: true },
      { name: "add_fridge_item" },
      { name: "update_fridge_item" },
      { name: "delete_fridge_item", destructive: true },
      { name: "list_expiring", readOnly: true, card: true },
      { name: "eat_fridge_item" },
      { name: "discard_fridge_item", destructive: true },
      { name: "move_fridge_items", destructive: true },
      { name: "delete_fridge_items", destructive: true },
    ],
  },
  {
    id: "groceries",
    title: "Groceries & stores",
    tools: [
      { name: "list_grocery_lines", readOnly: true, card: true },
      { name: "add_grocery_line" },
      { name: "check_grocery_line" },
      { name: "delete_grocery_line", destructive: true },
      { name: "clear_checked_grocery_lines", destructive: true },
      { name: "put_away_grocery_lines" },
      { name: "clear_grocery_list", destructive: true },
      { name: "move_grocery_lines", destructive: true },
      { name: "update_grocery_line", destructive: true },
      { name: "delete_grocery_lines", destructive: true },
      { name: "list_stores", readOnly: true },
      { name: "create_store" },
      { name: "update_store", destructive: true },
      { name: "delete_store", destructive: true },
      { name: "reorder_stores", destructive: true },
      { name: "set_store_sections", destructive: true },
    ],
  },
  {
    id: "recipes",
    title: "Recipes",
    tools: [
      { name: "log_recipe_portion", card: true },
      { name: "list_recipes", readOnly: true },
      { name: "get_recipe", readOnly: true, card: true },
      { name: "create_recipe" },
      { name: "add_recipe_ingredient" },
      { name: "set_recipe_portion" },
      { name: "set_recipe_variant" },
      { name: "clear_recipe_variant", destructive: true },
      { name: "delete_recipe", destructive: true },
      { name: "discard_recipe_draft", destructive: true },
      { name: "add_recipe_to_grocery" },
      { name: "cook_recipe" },
      { name: "log_recipe_for_people" },
      { name: "add_missing_to_groceries" },
      { name: "update_recipe" },
      { name: "update_recipe_ingredient" },
      { name: "remove_recipe_ingredient", destructive: true },
      { name: "reorder_recipe_ingredients" },
      { name: "import_recipe_from_text" },
      { name: "verify_recipe" },
      { name: "save_recipe" },
      { name: "import_recipe_from_url" },
      { name: "create_share_link", flag: "mcp-share-links" },
      { name: "list_share_links", readOnly: true, flag: "mcp-share-links" },
      { name: "revoke_share_link", destructive: true, flag: "mcp-share-links" },
      { name: "import_shared_recipe", flag: "mcp-share-links" },
    ],
  },
  {
    id: "catalog",
    title: "Food catalog & usuals",
    tools: [
      { name: "lookup_barcode", readOnly: true },
      { name: "rate_product", readOnly: true, card: true },
      { name: "list_usuals", readOnly: true, card: true },
      { name: "remove_usual", destructive: true },
      { name: "search_food", readOnly: true },
      { name: "get_food", readOnly: true },
      { name: "convert_quantity", readOnly: true },
      { name: "upsert_food" },
      { name: "merge_foods", destructive: true },
      { name: "link_product" },
      { name: "set_usual_product" },
    ],
  },
  {
    id: "household",
    title: "Household, rules & notifications",
    tools: [
      { name: "list_members", readOnly: true },
      { name: "get_household_config", readOnly: true },
      { name: "update_household_config" },
      { name: "delete_account", destructive: true },
      { name: "get_household_rules", readOnly: true },
      { name: "set_household_rules" },
      { name: "list_notices", readOnly: true, card: true },
      { name: "dismiss_notice", destructive: true },
      { name: "snooze_notice", destructive: true },
      { name: "mark_notices_read" },
      { name: "get_household_digest", readOnly: true },
      { name: "get_notification_settings", readOnly: true },
      { name: "set_notification_settings" },
    ],
  },
];

const ALL = MCP_TOOL_GROUPS.flatMap((g) => g.tools);
const ON = ALL.filter((t) => !t.flag);

/** Tool counts for the page. `on` is what a default deploy serves. */
export const MCP_STATS = {
  total: ALL.length,
  on: ON.length,
  gated: ALL.length - ON.length,
  readOnly: ON.filter((t) => t.readOnly).length,
  write: ON.filter((t) => !t.readOnly).length,
  destructive: ON.filter((t) => t.destructive).length,
  /** The in-chat cards (`WIDGET_TEMPLATES` in packages/widgets/build.ts, less the dev-only gallery). */
  cards: 13,
  /** `nutrition://weekly-summary` and `household://weekly-digest`. */
  resources: 2,
};
