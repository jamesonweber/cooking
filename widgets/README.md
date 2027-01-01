# Widgets

Two optional iPhone widgets with flat, colourful food art. They need iOS 26.4 or later and the newest Claude app.

- `meal-plan/`: a picture tile for each dinner, side and breakfast in the plan.
- `grocery-list/`: a grocery bag with the item count, and a tile for each store section.

Each folder has `widget.js` (the code), `widget.json` (its settings) and `data.json` (sample content).

## Set them up

1. Ask Claude to make the two iPhone widgets from these folders. Tell it which link each one should open: for example your Claude project for the meal plan, and your Grocery List sheet for the groceries. Claude puts the link in the line marked `SET THIS` in `widget.js`.
2. Ask Claude to save the links of both widgets in the `## Widgets` section of your `preferences.md`.
3. Open each widget in the Claude app on your iPhone and add it to your Home Screen.

## How they update

The `plan-meals` and `grocery-list` skills replace `data.json` in the widget each time they run. If `preferences.md` has no widget links, they skip this.

A widget cannot read a Claude Sheet. The grocery widget shows what Claude added, not ticks or rows added by hand.

## Art

The picture is chosen by words in the dish or section name (`FOOD` and the section pictures in `widget.js`). A dish with no match gets a cooking pot. When you save a recipe, the `extract-recipe` skill checks that the widget has a fitting picture. If there is none, it draws one and adds it to your widget.
