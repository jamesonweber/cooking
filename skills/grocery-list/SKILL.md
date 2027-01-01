---
name: "grocery-list"
description: "Use for the Cooking project grocery list: add a meal plan's ingredients or ad-hoc items (milk, paper towels, etc.) straight to the Grocery List Claude Sheet, offer to clear ticked items, recommend household staples from history, and log orders."
---

# Grocery list

The **Grocery List** Claude Sheet is the one and only grocery list. Its link is on the `**Grocery List sheet:**` line at the top of `/mnt/project-files/history/grocery-history.md`. Read the link from there every time; never hard-code it.
- **If the line is missing or empty:** create a new sheet titled "Grocery List" from the Sheet Artifact type (Artifact `quickstart` first). Sheet `Groceries`, header row Got, Item, Amount, Section. Style it: green header row, frozen header, 44px rows, Got column as checkboxes, a fill colour per Section through conditional rules on D2:D200 (exact section names below), and ticked rows greyed and struck through. Write its link to that line (create the file with its header if needed), and tell the user a new sheet was made.
- **If the link is there but the sheet can't be read:** tell the user and ask before making a new one; never replace the link without a yes.
- Sheet `Groceries`, table A:D: **Got** (checkbox), **Item**, **Amount**, **Section**.
- The user shops from it on their phone, ticks items, and adds or clears rows by hand.
- Read and write it only through the Claude Docs connector, following the Sheets type instructions (`guide` with `topic.sheets` first). Always read the sheet (`readSheets`, then `readCells`) right before writing.

Other files:
- `/mnt/project-files/history/grocery-history.md`: log, NEWEST FIRST. New entries go directly below the header. Never edit or remove past entries. Logs only meal names and NON-recipe items (always-buy, breakfast items, household staples, ad-hoc extras).
- `/mnt/project-files/household-staples.md`: the user edits it. `## Always buy` items go in with every meal plan. The other sections are staples to recommend when due.

## Every update: offer to clear purchased items
- When you read the sheet before an update, check for ticked rows (Got = true).
- If there are any, ask in the same reply: "These are ticked as bought: X, Y, Z. Remove them to keep the list clean?"
- Remove them only after the user says yes, with `deleteRows` on exactly those rows. Read the sheet again first; if the ticked rows changed, ask again. Delete from the bottom up so row numbers stay right.
- Never remove unticked rows, and never untick anything.

## Adding rows (all modes)
- Each row is `[false, Item, Amount, Section]`. Item is a short plain name ("Yellow onions", "Milk"); reuse the name used before in the history or sheet. Amount is metric [imperial]; for recipe pantry staples start it with `staple, `; for always-buy items write `always buy`; blank if there is no amount. Write a bare count as text with a leading apostrophe (`'4`), so it lines up with the other amounts.
- Skip an item when a row with the same Item (ignoring case) is already there with Got unticked, and say so. A ticked row does not count.
- Put each new row in its own section, so the list stays in store order (the section order below):
  - **The section is already in the sheet:** use `insertRows` with side `below` on the last row of that section's first block, then write the new rows there.
  - **The section is not in the sheet yet:** insert below the last row of the nearest earlier section that is there. If there is no earlier section, insert below the first item row, then use `moveRows` to put that first item row under the new rows.
  - **The sheet has no items:** write the rows directly under the header, with Got formatted as a checkbox.
  - Work from the last section up to the first, so that the row numbers above stay right. Inserted rows copy the checkbox and the look of the row they are inserted beside.
  - After writing, read the sheet again and check that every new row is in its section and has a checkbox.
- Never change, untick or delete existing rows, except the ticked-row removal above. Do not reorder existing rows unless the user asks. Then use `moveRows`, so each row's tick and amount move with it. Do not change the sheet's styling (colours, row heights, rules).
- Use the section names exactly as written here, because each one has its own colour in the sheet. Sections, in store order: Produce, Meat, Seafood, Dairy, Bread and tortillas, Canned and dry goods, International / Asian, Frozen, Pantry staples, Extras.

## Mode 1: Add a meal plan

Ask about staples first, then fill the sheet in one go.

1. Read `/mnt/project-files/meal-plan.md` and every recipe file it links to: the dinners, any side recipe in its `## Sides` section and any breakfast recipe in its `## Breakfast` section. For a recipe with a `## Choices` section, take the picked options and amounts from the `- **Choices:**` line in the plan, plus the fixed items in the recipe's Ingredients. Never add options that were not picked. If the plan has no Choices line for it, ask the user what to use before going on.
2. **Recommend household staples** (the items in `household-staples.md` outside `## Always buy`) from real purchase patterns in the history only, and wait for the answer before writing anything. Never add a staple without the user's pick.
   - A pattern needs at least 2 purchases in the history. Work out the actual gap in days between purchases (the average if there are 3 or more).
   - Recommend an item only if the days since its last purchase are at or past that gap. Give the dates as the reason, e.g. "Toilet paper: bought Nov 2 and Nov 30 (every 28 days), last bought 30 days ago".
   - Bought once or never: there is no pattern, so do not recommend it and do not guess a gap. List it under "Also available".
   - Ask in one short message: "Recommended: X (reason). Also available: ... Which should I add?" If nothing has a pattern yet, say so plainly: "Not enough history yet to show a pattern for any staple. Available: ... Want any?"
3. Sum the same ingredient across all the recipes (1 large + 1 yellow onion = "2, 1 large"). Turn amounts into things you buy: a bunch of cilantro, a can of chipotles ("need half"), a head of garlic. For cooked rice or pasta, give an uncooked amount marked "(estimate)". Skip water.
4. Recipe pantry staples (salt, oil, sugar, spices, soy sauce, mirin, vinegar and similar) ALWAYS go in, marked `staple, `. Do not ask about them; the user skips them in the store.
5. Add every `## Always buy` item from `household-staples.md`.
6. Add each item on the meal plan's Breakfast **Items** line, with Amount `breakfast`, in its store section (oatmeal, coffee, pancake mix and syrup go in Canned and dry goods).
7. Add the staples the user picked in step 2.
8. Write all of these rows to the sheet, each in its own section (see Adding rows).
9. Reply in a few lines: the sheet link, how many items were added, and the ticked-items question (if any).
10. Log one history entry for this meal plan (see below): the dinner, side and breakfast recipe names, and the always-buy items, breakfast items, staples and extras added. For a recipe with choices, put the picks in brackets after its name, separated by "and", e.g. `Pick-Your-Own Meat Dinner (salmon and broccolini)`.

## Mode 2: Add ad-hoc items

When the user says "add paper towels and bread" or similar:
1. Add the rows to the sheet, each in its own section (see Adding rows): food in its store section, everything else in Extras.
2. Reply in one line with what was added (and anything skipped as already on the list), plus the ticked-items question if any rows are ticked.
3. Log it: if today's newest history entry exists, add the item names to its Items line; otherwise insert a new entry with `Meals: none`.

## Update the grocery widget

Do this at the end of Mode 1 and Mode 2, if `/mnt/project-files/preferences.md` has a `## Widgets` section with a **Grocery widget** link; otherwise skip it.
- Replace only `data.json` in that artifact (read the current file first, keep the same keys, and use the live version as the base version). Keys: `at` (time now, ISO), `sections` (list of `name` and `items`, in store order), `staples` (list of recipe pantry staple names).
- Mode 1: build it new from the plan's recipes, the always-buy items, the breakfast items, and the staples and extras the user picked. Mode 2: add the new items to what is there.
- Never fill it from the sheet's contents. The widget does not show ticks or rows added by hand.
- If the update fails, say so and carry on.

## History entry

Insert directly below the header of `grocery-history.md`, above older entries:
```
## <YYYY-MM-DD>
- **Meals:** <recipe A>, <recipe B>   (or "none")
- **Items:** <Name>, <Name>, ...
```
Items = only non-recipe items: always-buy items, breakfast items, household staples and extras. Never log recipe ingredients or recipe pantry staples.