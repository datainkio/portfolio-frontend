---
description: "Provides a reusable page shell used by other templates via {% extends %}."
type: template
links:
  - "[base](base.md)"
---

# Cols 2 Before

Provides a reusable page shell used by other templates via `{% extends %}`.

## Template

- Source: [[cols-2-before.njk]]
- Path: `views/layouts/cols-2-before.njk`

## Purpose

Defines the structural shell (head/body wrappers, slots) inherited by pages.

Sets `pinFooter` and default `layoutBodyStyles` / `layoutMainStyles` for a grid `<body>`; it fills no blocks.

## Role in the System

Classified as a **layout** at the atomic **none** level based on its location under `views/`.

## Data and Context

- `layoutBodyStyles`, `layoutMainStyles` — defaults; a page template can override them.
- `docsNav` — referenced in the template.

## Relationships

- Extends:
  - [[base.njk]]
- Imports:
  - [[docs-nav.njk]]
- Likely used by:
  - Unknown

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
