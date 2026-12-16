---
description: "Defines Nunjucks macro: render."
type: template
links:
  - "[project](../card/project.md)"
---

# Project Cards

Defines Nunjucks macro: `render`.

## Template

- Source: [[project-cards.njk]]
- Path: `views/molecules/list/project-cards.njk`

## Purpose

Encapsulates reusable markup as Nunjucks macros for use by other templates.

## Role in the System

Classified as a **component** at the atomic **molecule** level based on its location under `views/`.

## Params

| Param      | Type  | Description                                                                                                       |
| ---------- | ----- | ----------------------------------------------------------------------------------------------------------------- |
| `projects` | array | Project records. Each renders through `molecules/card/project.njk` at heading level 4. The first card is `eager`. |

`params.classes` is merged onto the `<ul>` ahead of the list's own classes; [[work.njk]] passes its `cardStyles` this way.

## Layout

- **Below `lg`:** one centred column, `max-w-3xl`, with `75dvh` between cards.
- **`lg` and up:** the list is a grid item of its parent: `lg:col-span-5`, `xl:col-span-8`. Cards stack in one column with `gap-y-16`. The 12-column inner grid and the alternating offset (`col-span-10 even:col-start-3`) were removed on 2026-12-16.

## Relationships

- Imports:
  - [[project.njk]]
- Likely used by:
  - Unknown

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
