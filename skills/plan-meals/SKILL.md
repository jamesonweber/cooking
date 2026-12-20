---
name: "plan-meals"
description: "Use when the user wants to plan the next meals in the Cooking project: pick the planned number of saved recipes (or suggest some), ask about sides and breakfast, write meal-plan.md listing each recipe separately in cook order, then build the grocery list."
---

# Plan meals

Read `/mnt/project-files/preferences.md` first and follow it. If it does not exist, help the user set it up before continuing: ask in one short message how many people they cook for, whether they meal prep, the minimum servings a recipe should make, how many recipes to plan at a time, what they usually have for breakfast, which units they want, and any ingredients they dislike. Write their answers to `/mnt/project-files/preferences.md` with the sections Household, Planning, Sides, Breakfast, Units and Dislikes, then carry on.

The preferences file sets how many recipes to plan at a time (call it R; the steps below assume 2 if it is not set), how many people the food is for, and the cooking style. If it says one recipe at a time, never interleave or combine the steps of two recipes. Recipes live in `/mnt/project-files/recipes/` (skip `_TEMPLATE.md`). A breakfast recipe is one whose **Tags** line includes `breakfast`. A side recipe is one whose **Tags** line includes `side`. Every other recipe is a dinner recipe.

Ask the questions in this order, one message each, and wait for each answer: dinners, then sides, then breakfast, then staples (the grocery-list skill asks this one). Fill the grocery list last.

## Steps

1. **Pick the dinners.** Use dinner recipes only.
   - If the user names R recipes, use them.
   - If they ask for a suggestion, list the saved dinner recipes and suggest R of them: different proteins, and not a recipe from the **Meals** lines of the 2 newest entries (the top 2) in `/mnt/project-files/history/grocery-history.md` if other options exist. Say why in one line and wait for a yes.
   - If fewer than R dinner recipes are saved, say so and offer to extract a new one (extract-recipe skill).
2. **Ask about sides with dinner.** Do this every time.
   - Read the `## Sides` section of the preferences file. Each line names a side recipe to always recommend.
   - List those first as recommended, then any other side recipes by title.
   - Ask in one short message, e.g. "Sides with dinner: Simple Side Salad (recommended), or Garden Coleslaw? Pick any, or none." Wait for the answer.
   - If the Sides section is missing, list the side recipes and ask which, if any, to always recommend. Add the section with their answer (or "- None") before carrying on.
   - If no side recipes are saved, ask if they want a side this time and offer to save one (extract-recipe skill).
3. **Ask about breakfast.** Do this every time.
   - Read the `## Breakfast` section of the preferences file. Each line is a usual breakfast item. Items in brackets after it go on the list with it, e.g. "Pancake mix (with maple syrup)".
   - For each usual item, find the newest history entry whose **Items** line names it, and show that date ("last bought Dec 11", or "not bought yet").
   - List the breakfast recipes by title.
   - Ask in one short message, e.g. "Breakfast: Oatmeal (last bought Dec 11), Coffee (not bought yet), Pancake mix + maple syrup, or a recipe: Yogurt Berry Granola Bowls? Pick any, or none." Wait for the answer.
   - If the Breakfast section is missing, ask what they usually have for breakfast, add the section with their answer, then ask the question above. If they say they don't plan breakfast, write "- None" in the section and skip this step from then on.
4. **Read each recipe file in full**: dinners, sides and any breakfast recipe. Use the servings as written in each file (they are already scaled to the minimum servings in the preferences file).
5. **Decide the dinner cook order.** Use only facts from the recipe files: e.g. cook first the one whose source says it improves with time or keeps longer; eat first the one with the shorter fridge life. If nothing in the files points either way, put the quicker recipe second and say so.
6. **Write `/mnt/project-files/meal-plan.md`**, overwriting the old one. Layout:
   - Header: date made, total dinner servings and about how many meals for the number of people in the preferences file, the line "Cook these one at a time, in this order."
   - One `## <n>. [<Recipe title>](recipes/<file>.md)` section per dinner with: Servings, Time (prep/cook from the file), Equipment, "Before you start" (only if the recipe has an early step like chilling or soaking), Serving prep (what to make at serving time, e.g. fresh toppings), Storage (from the source) as stated in the file, or "No fridge or freezer times given".
   - `## Why this order`: one or two sentences.
   - `## Sides`: one `### [<Recipe title>](recipes/<file>.md)` per side picked, with Servings, Serving prep and Storage, as for dinners. If nothing was picked, write "- None this time."
   - `## Breakfast`: a line `- **Items:** <item>, <item>` with the usual items picked, including the items in brackets (e.g. Pancake mix, Maple syrup). Then one `### [<Recipe title>](recipes/<file>.md)` per breakfast recipe picked, with Servings, "Before you start" (only if needed), Serving prep and Storage, as for dinners. If nothing was picked, write "- None this time."
7. **Build the grocery list** with the grocery-list skill (Mode 1). It asks about household staples first, then fills the sheet.
8. Reply in short plain sentences: the dinners in order, total servings, the sides, the breakfast picks, and link meal-plan.md.

## Rules
- Metric first, imperial in brackets.
- Do not invent storage times. Do not change the recipes; if a step looks wrong in a recipe file, mention it.
