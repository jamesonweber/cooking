# CLAUDE.md

This file is about **developing the process**: how to change, add to and build on the skills and flows in this repository. It is not a place for one household's cooking preferences.

## Keep it generic

This repository must stay generic. Anyone should be able to load these skills and flows into their own Claude project and use them with their own recipes and preferences.

- Do not put personal data in this repo: no real meal plans or shopping history, no links to private sheets or documents, no names, and no private recipes.
- Example files (`preferences.md`, `meal-plan.md`, `history/grocery-history.md`, the example recipes) show the format with sample content only. The two dinner examples come from public websites; the side salad is a plain home-made example.
- Household preferences (people, meal prep, minimum servings, recipes per plan, cooking style, sides, units, dislikes) live in the user's `preferences.md`, never in a skill. Skills read that file first and, if it is missing, ask the user a few questions and create it. When you add a skill that depends on a preference, read it from `preferences.md` and add the field to the example file here.
- Links and IDs a skill needs at run time (such as the grocery sheet) are stored in the user's project files and read from there. If one is missing, the skill creates the thing and records its link.

## How the pieces fit

| Flow | Skill | Reads | Writes |
|---|---|---|---|
| Save a recipe | `extract-recipe` | `preferences.md`, a URL or photo, `recipes/_TEMPLATE.md` | `recipes/<slug>.md` |
| Plan meals | `plan-meals` | `preferences.md`, `recipes/`, `history/grocery-history.md` | `meal-plan.md` |
| Grocery list | `grocery-list` | `meal-plan.md`, recipes, `household-staples.md`, history | the Grocery List sheet, `history/grocery-history.md` |
| Cook | `cook-plan` | `preferences.md`, `meal-plan.md`, recipes | nothing (replies only) |

In a project, these files live under `/mnt/project-files/` with the same layout as this repo. Keep file names and section headings stable, because the skills find things by them. If you change a file's format, update every skill that reads it, and the example file here.

A recipe with a `## Choices` section (format in `recipes/_TEMPLATE.md`) has main ingredients that the user picks at planning time. `plan-meals` asks and writes a `- **Choices:**` line in `meal-plan.md`; `grocery-list` and `cook-plan` read that line.

The optional iPhone widgets in `widgets/` get their content from `data.json`. `plan-meals` and `grocery-list` replace that file in the user's own widgets, using the links in the `## Widgets` section of `preferences.md`. `extract-recipe` adds a picture to the `widget.js` of the user's meal plan widget when a new recipe has none that fits. If you change the keys in `data.json`, update the widget and the skill together. Keep real links and real data out of `widgets/`.

## Changing or adding a skill

- Each skill is `skills/<name>/SKILL.md` with `name` and `description` frontmatter. The description says when to use it, in one sentence.
- The copy that runs is the user's account skill. This repo holds the backup and the shared version. After a skill changes in the account, copy it here as is.
- Write steps as short numbered instructions. Say which file to read and write, and what to do when it is missing.
- When a new skill changes the flow, update the table above and `README.md`.

## Where changes go

- **New or changed skill, template, flow or example:** pull request to `main` in this repo (`jamesonweber/cooking`).
- **New or changed recipe:** pull request to `main` in `jamesonweber/cooking-recipes`, the private backup of the full recipe collection. Do not add it here.
- **Template change:** update `recipes/_TEMPLATE.md` in both repos.
- Never copy the real meal plan, grocery history or grocery sheet contents into either repo.
