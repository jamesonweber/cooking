---
name: "plan-meals"
description: "Use when the user wants to plan the next meals in the Cooking project: pick the planned number of saved recipes (or suggest some), write meal-plan.md listing each recipe separately in cook order, then build the grocery list."
---

# Plan meals

Read `/mnt/project-files/preferences.md` first and follow it. If it does not exist, help the user set it up before continuing: ask in one short message how many people they cook for, whether they meal prep, the minimum servings a recipe should make, how many recipes to plan at a time, which units they want, and any ingredients they dislike. Write their answers to `/mnt/project-files/preferences.md` with the sections Household, Planning, Units and Dislikes, then carry on.

The preferences file sets how many recipes to plan at a time (call it R; the steps below assume 2 if it is not set), how many people the food is for, and the cooking style. If it says one recipe at a time, never interleave or combine the steps of two recipes. Recipes live in `/mnt/project-files/recipes/` (skip `_TEMPLATE.md`).

## Steps

1. **Pick the recipes.**
   - If the user names R recipes, use them.
   - If they ask for a suggestion, list the saved recipes and suggest R recipes: different proteins, and not a recipe from the **Meals** lines of the 2 newest entries (the top 2) in `/mnt/project-files/history/grocery-history.md` if other options exist. Say why in one line and wait for a yes.
   - If fewer than R recipes are saved, say so and offer to extract a new one (extract-recipe skill).
2. **Read each recipe file in full.** Use the servings as written in each file (they are already scaled to the minimum servings in the preferences file).
3. **Decide the cook order.** Use only facts from the recipe files: e.g. cook first the one whose source says it improves with time or keeps longer; eat first the one with the shorter fridge life. If nothing in the files points either way, put the quicker recipe second and say so.
4. **Write `/mnt/project-files/meal-plan.md`**, overwriting the old one. Layout:
   - Header: date made, total servings and about how many meals for the number of people in the preferences file, the line "Cook these one at a time, in this order."
   - One `## <n>. [<Recipe title>](recipes/<file>.md)` section per recipe with: Servings, Time (prep/cook from the file), Equipment, "Before you start" (only if the recipe has an early step like chilling or soaking), Serving prep (what to make at serving time, e.g. fresh toppings), Storage (from the source) as stated in the file, or "No fridge or freezer times given".
   - `## Why this order`: one or two sentences.
5. **Build the grocery list** with the grocery-list skill (build mode).
6. Reply in short plain sentences: the recipes in order, total servings, and link meal-plan.md.

## Rules
- Metric first, imperial in brackets.
- Do not invent storage times. Do not change the recipes; if a step looks wrong in a recipe file, mention it.