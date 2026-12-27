---
description: "Provides a reusable page shell used by other templates via {% extends %}."
type: template
links:
  - "[base](base.md)"
---

# Cols 3

Provides a reusable page shell used by other templates via `{% extends %}`.

## Template

- Source: [[cols-3.njk]]
- Path: `views/layouts/cols-3.njk`

## Purpose

Fills the `content` block defined by `base.njk`, sets `pinFooter`, and sets default `layoutBodyStyles` / `layoutMainStyles` to lay out a three-column grid. It adds no blocks or markup of its own.

## Role in the System

Classified as a **layout** at the atomic **none** level based on its location under `views/`.

## Data and Context

- `content` — referenced in the template.
- `layoutBodyStyles`, `layoutMainStyles` — defaults; a page template can override them.

## Relationships

- Extends:
  - [[base.njk]]
- Likely used by:
  - [[design-doc.njk|../templates/design-doc/design-doc.md]], for the design-system reference's third column (`layoutSidebarAfter` and the `sidebarAfter` block)

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
