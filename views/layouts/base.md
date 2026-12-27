---
description: "Provides a reusable page shell used by other templates via {% extends %}."
type: template
links:
  - "[badge](../organisms/header/badge.md)"
  - "[global-footer](../organisms/footer/global-footer.md)"
  - "[skip-links-nav](organisms/navigation/skip-links-nav.njk)"
  - "[head](../layouts/partials/head/head.md)"
  - "[gtm-noscript](../layouts/partials/gtm-noscript/gtm-noscript.md)"
---

# Base

Provides a reusable page shell used by other templates via `{% extends %}`.

## Template

- Source: [[base.njk]]
- Path: `views/layouts/base.njk`

## Purpose

Defines the structural shell (head/body wrappers, slots) inherited by pages.

## Blocks

`base.njk` owns every structural block; child layouts and templates only fill them. Blocks carry markup; classes and flags are variables (below).

- `head` — empty; follows the head partial.
- `prelude` — empty; follows the skip links and precedes the badge. For full-page layers and early scripts (preloader, backgrounds).
- `sidebarBefore` — empty, no wrapper; the filler supplies its own element. Precedes `<main>`.
- `content` — inside `<main>`; defaults to the header (`title`, `abstract`) and `body`.
- `afterMain` — follows `<main>`.
- `sidebarAfter` — inside the trailing `<aside>`, rendered only when `layoutSidebarAfter` is set.
- `scripts` — end of `<body>`.

## Variables

Set at a template's top level with `{% set %}`. A layout supplies a default with `{% set layoutX = layoutX or <default> %}`, so the page template's own value wins. Class variables take a string or a variants object (`classes` filter).

- `layoutBodyBaseStyles` — replaces the default body surface classes.
- `layoutBodyStyles` — classes appended to `<body>`.
- `layoutMainBaseStyles` — replaces the default `<main>` classes; `focus:outline-none` always stays.
- `layoutMainBusy` — when truthy, `<main>` gets `aria-busy="true"`.
- `layoutMainStyles` — classes appended to `<main>`.
- `layoutMainExtraStyles` — classes appended after `layoutMainStyles`, to add to a layout's default without replacing it.
- `layoutSidebarAfter` — renders the trailing `<aside>`.
- `layoutSidebarAfterStyles` — classes on the trailing `<aside>`.
- `smoothScroll` — wraps the page in `#page-main` for ScrollSmoother and pins the footer.
- `pinFooter` — keeps the footer absolute rather than in flow.

## Role in the System

Classified as a **layout** at the atomic **none** level based on its location under `views/`.

## Data and Context

- `abstract` — referenced in the template.
- `body` — referenced in the template.
- `breadcrumbs` — referenced in the template.
- `content` — referenced in the template.
- `footer` — referenced in the template.
- `header` — referenced in the template.
- `layoutSidebarAfter` — referenced in the template.
- `skip_links` — referenced in the template.
- `title` — referenced in the template.

## Relationships

- Includes:
  - [[head.njk]]
  - [[gtm-noscript.njk]]
- Imports:
  - [[badge.njk]]
  - [[global-footer.njk]]
  - [[skip-links-nav.njk]]
- Likely used by:
  - All pages and templates.

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
