---
description: "Defines Nunjucks macro: render."
type: template
links:
  - "[section-cap](../../molecules/section-cap.md)"
  - "[project](../../molecules/card/project.md)"
  - "[projects-by-industry](../../molecules/list/projects-by-industry.md)"
---

# Work

Defines Nunjucks macro: `render`.

## Template

- Source: [[work.njk]]
- Path: `views/organisms/section/work.njk`

## Purpose

Encapsulates reusable markup as Nunjucks macros for use by other templates.

## Role in the System

Classified as a **component** at the atomic **organism** level based on its location under `views/`.

## Industry nav disclosure

There is no separate toggle button (the `directional-toggle` atom was removed). **Below `lg`** the industry list rests collapsed to its current (in-view) item, which doubles as the disclosure control — tapping the `aria-current` link expands the rest, other links navigate. The current link floats first (`max-lg:…order-first`) and shows a chevron. At `lg` and up the list rests open as a horizontal jump link bar. Drive logic lives in [[managers.workheadermanager|WorkHeaderManager]]; see `specs/animation/work-section-navigation.animation-spec.md`.

**Stacking:** the jump links `<nav>` (`sticky inset-8 z-10`) needs the explicit `z-10`. Sticky alone creates no winning stacking context, so the positioned industry-section blocks and project cards (shadow/outline, their own stacking) paint over the sticky nav and swallow pointer events on the links — the nav looks present but is un-clickable. Keep `z-10` (or higher than the cards) on the nav.

## Params

| Param           | Type    | Description                                                                                                                                                                                                                              |
| --------------- | ------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`            | string  | Section id. Defaults to `work`.                                                                                                                                                                                                          |
| `classes`       | string  | Merged with the section's own classes on the `<section>`.                                                                                                                                                                                |
| `copy`          | object  | `heading` (defaults to "Work") is the `h2` text. `body` (HTML, from the Sanity `workBody` field) renders inside the `<header>`, after the `h2`, so it pins with the header (2026-12-05). A missing body renders a placeholder paragraph. |
| `order`         | string  | Read but not used.                                                                                                                                                                                                                       |
| `headingId`     | string  | Id for the heading and `aria-labelledby`. Defaults to the section id.                                                                                                                                                                    |
| `buildDate`     | Date    | Read but not used.                                                                                                                                                                                                                       |
| `projects`      | array   | Project records, rendered as one list of project cards.                                                                                                                                                                                  |
| `groupProjects` | boolean | Read but not used.                                                                                                                                                                                                                       |

## Layout and header pin

State on 2026-12-16. The pin itself is in [[WorkTriggers.js]]; the classes here decide what it looks like.

- **Header:** `h-dvh`, content centred vertically. `WorkTriggers` pins it from the section's top reaching the viewport top to the section's bottom reaching the viewport bottom.
- **Below `lg`:** the header and the card list stack. The list follows the full-height header, so its top is at the viewport bottom when the header pins. The cards are full-bleed: `max-lg:-mx-8` cancels the `px-8` on `<main>` in `home.njk`, and the two values must be kept equal by hand.
- **`lg` and up:** the section is a 12-column grid with `gap-24`. At `lg` the header takes 6 columns and the list 5; at `xl` the header takes 4 and the list 8. The list's spans are set in [[project-cards.njk]], not here. The header and the list share a grid row. The `lg:mt-[100dvh]` that held the list one viewport down is gone, so the list starts level with the header.
- **Covered state:** `WorkTriggers` sets `data-covered` on the header once the first project reaches the viewport top. `max-lg:data-covered:opacity-0!` hides the header below `lg`, where the cards cover it. From `lg` up it stays visible. Opacity keeps the `h2` in the accessibility tree.
- `cardStyles` is applied to the list (`<ul>`), not to each card.

## Statistics

The homepage statistics grid (the "Impact" `<dl>`) no longer lives in this section. It moved to its own section organism, [[impact.njk]] (`views/organisms/section/impact.njk`), rendered between Hero and Work.

## View all link

After the project list the section renders a `<footer>` holding one link, "View all work", to the work landing page (`/work/`, `ia/projects.md`). The homepage passes only featured projects, so this link is the route to the full list. It is built with the `cta` atom and styled like the card CTA (serif, italic, trailing arrow). It has no `data-projects-el` attribute, so `Work.js` does not animate it.

## Relationships

- Imports:
  - [[section-cap.njk]]
  - [[project.njk]]
  - [[projects-by-industry.njk]]
- Likely used by:
  - Unknown

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
