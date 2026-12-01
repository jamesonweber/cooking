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
- `/mnt/project-files/history/grocery-history.md`: log, NEWEST FIRST. New entries go directly below the header. Never edit or remove past entries. Logs only meal names and NON-recipe items (always-buy, household staples, ad-hoc extras).
- `/mnt/project-files/household-staples.md`: the user edits it. `## Always buy` items go in with every meal plan. The other sections are staples to recommend when due.

## Every update: offer to clear purchased items
- When you read the sheet before an update, check for ticked rows (Got = true).
- If there are any, ask in the same reply: "These are ticked as bought: X, Y, Z. Remove them to keep the list clean?"
- Remove them only after the user says yes, with `deleteRows` on exactly those rows. Read the sheet again first; if the ticked rows changed, ask again. Delete from the bottom up so row numbers stay right.
- Never remove unticked rows, and never untick anything.

## Adding rows (all modes)
- Each row is `[false, Item, Amount, Section]`. Item is a short plain name ("Yellow onions", "Milk"); reuse the name used before in the history or sheet. Amount is metric [imperial]; for recipe pantry staples start it with `staple, `; for always-buy items write `always buy`; blank if there is no amount. Write a bare count as text with a leading apostrophe (`'4`), so it lines up with the other amounts.
- Skip an item when a row with the same Item (ignoring case) is already there with Got unticked, and say so. A ticked row does not count.
- Write new rows directly under the last filled row, with Got formatted as a checkbox. Never change, untick, sort or delete existing rows, except the ticked-row removal above. Do not change the sheet's styling (colours, row heights, rules).
- Use the section names exactly as written here, because each one has its own colour in the sheet. Sections, in store order: Produce, Meat, Seafood, Dairy, Bread and tortillas, Canned and dry goods, International / Asian, Frozen, Pantry staples, Extras.

## Mode 1: Add a meal plan

1. Read `/mnt/project-files/meal-plan.md` and the recipe files it links to.
2. Sum the same ingredient across both recipes (1 large + 1 yellow onion = "2, 1 large"). Turn amounts into things you buy: a bunch of cilantro, a can of chipotles ("need half"), a head of garlic. For cooked rice or pasta, give an uncooked amount marked "(estimate)". Skip water.
3. Recipe pantry staples (salt, oil, sugar, spices, soy sauce, mirin, vinegar and similar) ALWAYS go in, marked `staple, `. Do not ask about them; the user skips them in the store.
4. Add every `## Always buy` item from `household-staples.md`.
5. Write all of these rows to the sheet in section order, straight away.
6. **Recommend household staples** (the other items in `household-staples.md`) from the history:
   - Bought in 2+ orders: recommend if the orders or days since the last purchase are at or past the usual gap, with the reason, e.g. "Toilet paper: last bought 3 orders ago (Nov 2), you usually buy it every 3 orders".
   - Bought once: recommend if that was 3+ orders ago.
   - Never bought: do not recommend.
7. Reply in a few lines: the sheet link, how many items were added, the ticked-items question (if any), then "Recommended: X (reason), Y (reason). Want them added?" (or "No staples look due."), and "Also available: ..." with the other staples by name.
8. Add whatever the user picks to the sheet.
9. Log one history entry for this meal plan (see below), including the always-buy items and any staples or extras added in steps 6 to 8.

## Mode 2: Add ad-hoc items

When the user says "add paper towels and bread" or similar:
1. Add the rows to the sheet (food in its store section, everything else in Extras).
2. Reply in one line with what was added (and anything skipped as already on the list), plus the ticked-items question if any rows are ticked.
3. Log it: if today's newest history entry exists, add the item names to its Items line; otherwise insert a new entry with `Meals: none`.

## History entry

Insert directly below the header of `grocery-history.md`, above older entries:
```
## <YYYY-MM-DD>
- **Meals:** <recipe A>, <recipe B>   (or "none")
- **Items:** <Name>, <Name>, ...
```
Items = only non-recipe items: always-buy items, household staples and extras. Never log recipe ingredients or recipe pantry staples.