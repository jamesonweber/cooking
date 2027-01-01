---
name: "cook-plan"
description: "Use when the user asks \"what are we cooking\", \"start cooking\" or similar in the Cooking project: link all of the current meal plan's recipe files with a short summary of what to cook first."
---

# Cook plan

Read `/mnt/project-files/preferences.md` and follow its cooking style. If it says one recipe at a time, never merge or interleave the recipes. If the file does not exist, carry on with one recipe at a time and offer to set it up (the plan-meals skill does this).

1. Read `/mnt/project-files/meal-plan.md`. If it does not exist, say there is no current plan and offer to make one (plan-meals skill).
2. Reply once, with all of the plan's recipes:
   - Attach every recipe file the plan links to (`/mnt/project-files/recipes/<file>.md`) and link each by its path, in cook order, e.g. `1. [Instant Pot Chicken Tinga](/mnt/project-files/recipes/chicken-tinga-instant-pot.md)`.
   - A short summary: total servings, which to cook first and why (the plan's "Why this order" line), and one line each for any "Before you start", serving prep or storage note from the plan.
   - If a recipe has a `- **Choices:**` line in the plan, name the picks next to its link, e.g. "with salmon and broccolini", and say to follow only those options in the recipe's Choices section. Answer questions about amounts, times and temperatures for the picked options only.
   - If the plan's `## Sides` section lists side recipes, attach and link their files after the dinners under "Sides", with any serving prep note.
   - If the plan's `## Breakfast` section lists a breakfast recipe, attach and link its file too, after the dinners and sides under "Breakfast", with its "Before you start" note (e.g. chill the dressing the night before). Name the usual breakfast items in one line.
   - Do not paste ingredients or steps into chat. If the user asks about a step, answer it from the file.
3. Do not add freezing or storage advice that is not in the files. Keep it readable on a phone: short lines, no tables.