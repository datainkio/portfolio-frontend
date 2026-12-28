---
description: "The fixed top-left badge button that opens a full-bleed site-map dialog with the build info and a close button."
type: template
links:
  - "[button](../../atoms/button.md)"
  - "[icon](../../atoms/icon.md)"
  - "[hanko](../../atoms/hanko/hanko.md)"
  - "[sitemap](../navigation/sitemap.md)"
  - "[primary-nav](../navigation/primary-nav.md)"
  - "[BadgeManager](../../../js/choreography/managers/BadgeManager/BadgeManager.md)"
---

# Badge

Defines Nunjucks macro: `render`. Replaced the global header on 2026-11-17.

## Template

- Source: [[badge.njk]]
- Path: `views/organisms/header/badge.njk`

## Purpose

Site chrome reduced to the badge and a nav strip. The [[primary-nav.njk]]
links (`<nav id="badge-nav">`) sit fixed at the top right while the dialog is
closed, and appear and hide with the badge. A `<button>` fixed at the top left shows
the Hanko mark, styled like the old header's home link. It opens a native
`<dialog>`, full bleed over the graph-paper page background, holding:

- a top bar with the build info ([[build-view.njk]], used as-is) and a close
  button (the `close` icon in the `icon` button variant), upper right;
- the [[sitemap.njk]], centred vertically: the open dialog is a flex column
  (`open:flex`, so it stays `display: none` when closed) and the site map's
  `<nav>` takes `my-auto`.

Home is reached from the site map, not from the badge.

## Role in the System

An **organism** composed of the [[button.njk]], [[icon.njk]] and
[[hanko.njk]] atoms and the [[sitemap.njk]], [[primary-nav.njk]] and
[[build-view.njk]] organisms. Rendered by [[base.njk]] and [[home.njk]], outside
`#page-main-content` so `position: fixed` holds under ScrollSmoother.

## Params

| Param           | Type   | Description                                                                 |
| --------------- | ------ | --------------------------------------------------------------------------- |
| `logoSvg`       | string | Hanko SVG markup for the badge. Without it the badge shows the text "Home". |
| `pages`         | array  | `collections.all`, passed to the site map and the nav strip.                |
| `cms`           | object | CMS document; `navigation[0].headerItems` feed the nav strip.               |
| `projects`      | array  | `collections.projects`, passed to the site map for the Work industry links. |
| `currentUrl`    | string | Passed to the site map and the nav strip.                                   |
| `buildDate`     | Date   | Passed to the build info.                                                   |
| `buildVersions` | object | Passed to the build info.                                                   |

## Behaviour

[[BadgeManager.js]] binds to `data-badge-el="toggle" | "dialog" | "close" | "links"`.
The nav strip (`links`) ships `hidden` and is revealed, hidden and shown with the badge.
It removes `hidden` from the badge (cued by `hero:intro:complete` on home,
immediately elsewhere), hides it on scroll down and shows it on scroll up,
opens the dialog and animates the close button in after a 1s delay.
`aria-expanded` on the badge tracks the dialog. A CSS rule in
`styles/base.css` locks page scroll while the dialog is open; on
ScrollSmoother pages the manager also pauses the smoother so the dialog
itself can scroll. A click on a link in the dialog to a hash on the current
pathname (the Work industry links, opened on /work/) closes the dialog, then
native hash navigation scrolls to the section; other links navigate away. The dialog is `size-full max-h-none`, so it fills the
viewport and scrolls inside (`overflow-y-auto`).

## Accessibility

- The badge is a `<button>` with `aria-label="Site map"`,
  `aria-haspopup="dialog"`, `aria-controls="badge-dialog"` and
  `aria-expanded`.
- The dialog is labelled "Site map"; the native modal traps focus, closes on
  Escape and returns focus to the badge.
- The close button carries `autofocus`, so focus lands on it when the dialog
  opens.

## Without JavaScript

The badge stays `hidden`: it can't open the dialog without script. The nav
strip stays `hidden` with it. The footer's primary nav still links every
landing page.

## Stacking

The top bar is `absolute` across the top of the dialog, out of flow so it
doesn't push the site map off centre. It keeps `z-10` with a `-z-10`
backdrop (now transparent), the arrangement the old header used: the build-info drawer (`-z-20`) tucks behind the bar when
closed and slides out over the site map when open.

## Notes

- One instance per page: the dialog id `badge-dialog` is fixed, and
  [[build-view.njk]] carries the fixed id `build-info-list`.
