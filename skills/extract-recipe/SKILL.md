---
name: "extract-recipe"
description: "Use when the user gives a recipe URL to save: extract it into the Cooking project's recipe template (units, servings and dislike flags from the preferences file, source-only freezing notes)."
---

# Extract a recipe from a URL

Turn a recipe web page into a markdown file in the project's recipe collection, so it can be used for meal planning and grocery lists later.

## Preferences

Read `/mnt/project-files/preferences.md` first and follow it. If it does not exist, help the user set it up before continuing: ask in one short message how many people they cook for, whether they meal prep, the minimum servings a recipe should make, how many recipes to plan at a time, which units they want, and any ingredients they dislike. Write their answers to `/mnt/project-files/preferences.md` with the sections Household, Planning, Units and Dislikes, then carry on.

## Where things live

- Recipe folder: `/mnt/project-files/recipes/`
- Template: `/mnt/project-files/recipes/_TEMPLATE.md` (read it first and follow it exactly)
- Example of a finished recipe: `/mnt/project-files/recipes/chicken-tinga-instant-pot.md`
- File name: kebab-case slug of the recipe title, e.g. `chicken-tinga-instant-pot.md`. If the file exists, ask before overwriting.

## Core rule: record only what the source says

Do not add assumptions or general guidance. This applies especially to freezing, defrosting, reheating, cooking from frozen, storage times and make-ahead notes, and to tags like freezer-friendly. If the source says nothing on a topic, say so in one line instead of filling it in.

## Steps

1. **Fetch the page.** Use WebFetch (curl to recipe sites is blocked by the network proxy). Ask for the full recipe card: name, yield, prep/cook/total time, every ingredient with amounts and group headings, every step with times and temperatures, and all notes (storage, make-ahead, freezing, substitutions). If the page has no recipe card or the fetch fails, tell the user and stop.
2. **Servings.** Use the minimum servings from the preferences file (call it M). Keep the original amounts if the recipe makes M or more servings. If it makes fewer, scale everything up to M and write "M (scaled up from the original N)". Round scaled amounts to values that can be measured. Cooking times do not change with batch size.
3. **Units.** Follow the units preference. For metric first with the original imperial in [brackets] (so the user can check the conversion), use these rules:
   - Weights in g (1 oz = 28 g, 1 lb = 454 g, round sensibly).
   - Liquids in ml (1 cup = 240 ml). Spoons in ml (1 tsp = 5 ml, 1 tbsp = 15 ml).
   - Dry ingredients given in cups: grams where a standard weight is known (e.g. flour 1 cup = 125 g, sugar 1 cup = 200 g), else ml.
   - Temperatures in °C [°F]. Oven: round to the nearest 5 °C.
   - Countable items (eggs, cloves, tomatoes, tortillas) stay as counts with no brackets.
   - If the source is already metric, keep it and omit brackets.
4. **Flag dislikes.** Search ingredients and steps for every item in the Dislikes section of the preferences file, including the forms and limits it lists. Where it says small amounts are fine, list those as minor and change nothing.
   For each major flag, propose either an alternative (e.g. mustard in a dressing -> extra lemon juice or a little honey and garlic; mustard as an emulsifier -> egg yolk or mayonnaise; vinegar -> reduce by half and add citrus juice) or omitting it, and ask the user which they prefer before finalizing. Write the outcome in the Flags section. If nothing is found, write "None".
5. **Write the recipe** using the template sections in order: header block, Ingredients (keep the site's groups), numbered Instructions (one action per step, rewritten in plain words, not copied verbatim), Freezing, Notes, Flags (always last).
6. **Freezing section.** Always include the heading. Record only the freezing, defrosting, reheating and cooking-from-frozen details the source gives. If the source gives none, write "The source gives no freezing instructions."
7. **Tags.** Main protein and meal type. Add freezer-friendly only if the source says the dish freezes.
8. **Check the widget picture**, if the preferences file has a `## Widgets` section with a **Meal plan widget** link; otherwise skip this step. Skip it too for an ingredient mix or sauce that is never planned as a dish.
   - Read the live `widget.js` of that artifact. `KINDS` is a list of name patterns, tried in order, that points to the pictures in `FOOD`. A dish that matches none gets the cooking pot (`pot`).
   - Test the recipe title and the short name that a meal plan would use (e.g. "Butter chicken"). For a recipe with a `## Choices` section, test the name of each main option instead (e.g. "Pork chops").
   - **Covered:** both names reach a picture that looks like the dish. Change nothing. A general picture is fine when it fits, such as a soup bowl for a soup. A wrong one is not, such as a beef bowl for plain rice.
   - **A fitting picture exists, but the name does not reach it:** add a pattern for it to `KINDS`.
   - **No fitting picture:** draw one in the same flat, colourful style, as a new entry in `FOOD` built from the same helpers (`bowl`, `plate`, `P`, `E`, `many`), and add its pattern to `KINDS`. Put specific patterns before general ones, and check that no saved recipe changes to a wrong picture.
   - To change the widget, follow the iphone-widget-builder skill: run its checks, look at the new picture, and update the same artifact. Keep everything else in the widget, including `data.json`, as it is.
   - If this fails, say so. The recipe stays saved and the widget shows the cooking pot.
9. **Report back** in one short message with the file attached: title, servings, any flags and the question about them, and any conversions you were unsure of. If the widget changed, show the new picture and say: "If the widget's card shows Update, tap it."