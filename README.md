# cooking

The steps we use to go from "what should we eat?" to a cooked, meal-prepped week, run by Claude skills in a Claude project. This repository holds the workflow with two worked examples

## How it works

First, **set your preferences.** `preferences.md` holds how many people you cook for, minimum servings, how many recipes to plan at a time, sides to always recommend, your usual breakfasts, units and dislikes. If you don't have one yet, Claude asks a few questions and creates it the first time you use a skill.

1. **Save a recipe.** Send Claude a recipe link (or a photo of a cookbook page, or type in your own). Claude writes it up in a standard format using your preferences: your units, your minimum servings, and any ingredients you dislike flagged so you can choose a swap. It lands in `recipes/`.
2. **Plan the meals.** Ask Claude to plan the next meals. It picks the number of saved recipes set in your preferences (or suggests some you haven't had recently) and writes a meal plan that lists them in the order to cook them. It asks which sides to have with dinner (side recipes you always want are recommended every time), and what you want for breakfast: your usual items (with when you last bought each) or a saved recipe tagged `breakfast`. A recipe can also leave its main ingredients open, such as a dinner where you pick the meat and the vegetables: give it a `## Choices` section (see `recipes/_TEMPLATE.md`), and Claude asks for your picks each time you plan it and puts only those on the grocery list.
3. **Build the grocery list.** Claude first suggests household items that are probably running low, based on what we bought before, and asks which to add. Then it adds everything for the plan to the Grocery List sheet, plus the breakfast picks and the things on the always-buy list (for example milk and bread). We shop from the sheet on a phone and tick items off.
4. **Cook.** Ask "what are we cooking?" and Claude sends the recipes in the plan, says which to start first and why, and lists any prep to do ahead.

## What's in here

- `skills/`: the four Claude skills that run the steps above (save a recipe, plan meals, grocery list, cook).
- `recipes/`: the template every recipe follows, plus two example recipes from public sites, [Instant Pot Chicken Tinga](recipes/chicken-tinga-instant-pot.md) and [Gyudon](recipes/gyudon-japanese-beef-rice-bowl.md), and a simple home-made side, [Simple Side Salad](recipes/simple-side-salad.md).
- `meal-plan.md`: an example meal plan using those two recipes.
- `history/grocery-history.md`: example shopping history, used to suggest staples that are probably running low.
- `preferences.md`: an example preferences file.
- `household-staples.md`: things we always buy and things to keep stocked.
- `widgets/`: two optional iPhone widgets, for the meal plan and the grocery list, with setup steps.

The grocery list itself is a Claude Sheet, not a file, so it isn't in this repository.

## Keeping it up to date

Each time we add or change a skill, Claude opens a pull request here.
