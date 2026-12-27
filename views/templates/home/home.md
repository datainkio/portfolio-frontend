---
description: Renders a top-level Eleventy page.
type: template
links:
  - "[base](../../layouts/base.md)"
  - "[home-landing](../../organisms/header/home/home-landing.md)"
  - "[section-cap](../../molecules/section-cap.md)"
  - "[global-footer](../../organisms/footer/global-footer.md)"
  - "[skip-links-nav](../../organisms/navigation/skip-links-nav.md)"
  - "[sizzle-background](../../molecules/background/sizzle-background.md)"
  - "[hero](../../organisms/section/hero.md)"
  - "[impact](../../organisms/section/impact.md)"
  - "[awards](../../organisms/section/awards.md)"
  - "[work](../../organisms/section/work.md)"
  - "[organizations](../../organisms/section/organizations.md)"
  - "[contact](../../organisms/section/contact.md)"
  - "[dev-note](../../layouts/partials/dev-note/dev-note.md)"
  - "[head](../../layouts/partials/head/head.md)"
  - "[gtm-noscript](../../layouts/partials/gtm-noscript/gtm-noscript.md)"
  - "[choreography-script](choreography-script.md)"
---

# home.njk

Renders a top-level Eleventy page. Extends [`layouts/base.njk`](../../layouts/base.md), which owns the `<html>` shell; this template fills the `prelude`, `content` and `scripts` blocks and sets `smoothScroll`, `layoutBodyBaseStyles`, `layoutMainBaseStyles` and `layoutMainBusy`. Parses header.data-preloader, first-paints, runs scripts, and owns scroll lock / aria-busy state as part of the #preloader strategy ^203e9d

## Template

- Source: [[home.njk]]
- Path: `views/templates/home/home.njk`

## Purpose

Generates a routed page in the Eleventy build.

## Role in the System

Classified as a **page type** at the atomic **template** level based on its location under `views/`.

### Preloading Roles

Actual execution order. Steps 1 and 4 are `head.njk` includes; step 6 is
`choreography-script.njk` at the end of `<body>`. `base.njk` also loads `js/layouts/badge.js` there, which stands down on this page because `window.__enableChoreography` is true.

1. run inline session management script mid-parse — classic script in `<head>`, before `<body>` is parsed ^cfcf23
2. `<div data-preloader>` found ^559504
3. first paint (CSS-only preload animation) ^a9caea
4. load Preloader.js — `<head>` module, runs once parsing is done (`readyState` "interactive") ^ecb8b3
5. initialize preloader (initPreloader()) ^3c1561
6. load choreography bundle → AnimationDirector.js ^d4166b
7. the bundle resolves and evaluates after `DOMContentLoaded`, and the Director constructs via `requestIdleCallback` ^60f6f2

## Data and Context

- `Background` — `sizzle-background.njk`, `{id, videoSrc, poster}`.
- `SkipLinksNav` — `skip-links-nav.njk`, no params (rendered by `base.njk`).
- `SectionCap` — `section-cap.njk`, `{title}` (preloader-state cap, not a content section).
- `PageHeader.home_landing` — `home-landing.njk`, `{svg}` (also the preloader overlay).
- `HeroSection` — `hero.njk`, `{id, copy}`.
- `ImpactSection` — `impact.njk`, `{id, statistics}`.
- `ProjectsSection` — `work.njk`, `{id, copy, projects}`.
- `OrganizationsSection` — `organizations.njk`, `{id, copy, organizations}`.
- `AwardsSection` — `awards.njk`, `{id, copy, awards}`.
- `ContactSection` — `contact.njk`, `{id, copy, contact}`.
- `GlobalFooter` — `global-footer.njk` (rendered by `base.njk`; `smoothScroll` gives it the pinned classes), `{classes}` — the default class string plus `absolute inset-x-0 bottom-0`; see [global-footer](../../organisms/footer/global-footer.md) § Placement for why (ScrollSmoother wrapper is fixed, so the footer is pinned to the bottom of `<body>` and `<main>` reserves its height with `pb-48`).
- Computed at page top: `home`, `projects`, `awards`, `organizations`, `logo`, `backgroundVideo`, `backgroundPoster`.

## Relationships

- Extends:
  - [[base.njk]] (which includes dev-note, head and gtm-noscript, and renders the skip links, badge and footer)
- Includes:
  - [[choreography-script.njk]]
- Imports:
  - [[home-landing.njk]]
  - [[section-cap.njk]]
  - [[sizzle-background.njk]]
  - [[hero.njk]]
  - [[awards.njk]]
  - [[work.njk]]
  - [[organizations.njk]]
  - [[contact.njk]]
- Likely used by:
  - Unknown

## Notes for Future Maintenance

- The page background (neutral-950 paper and primary-100 grid) is one utility,
  `bg-page-graphpaper` (`styles/backgrounds/Graphpapers.css`), declared on
  `<html>` only — the root background covers the whole canvas. `<body>` carries
  no background. The preloader overlay uses the same utility so the two can't
  drift. `base.njk`'s default `<body>` pair is replaced here through
  `layoutBodyBaseStyles`.
- Gel blending doesn't depend on `<body>`'s background. The gels sit in
  `#background`, which is `fixed -z-10` (and transformed on perspective tiers),
  so it forms its own stacking context, and in CSS every stacking context is an
  isolated blending group: `mix-blend-mode` on a gel only reaches what is painted
  inside `#background`. `<body>`'s background was never in that backdrop.
- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?

---

## Developer-facing comment channel (templating strategy)

This page is the host for the **HTML-comment channel** — the templating half of
the two-channel narrative defined in
[ADR 0005](../../../../context/handoffs/2026-06-29-dev-channel-narrative-plan.md). Pairs
with the `console.log` channel in [[dev-note.md]] (IXD/motion). The two
**cross-reference, never duplicate**.

Delivered as shipped `<!-- … -->` comments (not `{# … #}`, which compile away),
anchored at the element each one explains. Audience: a developer reading View
Source, deciding _"could I maintain this — and will it make me a hero?"_

### Content outline

1. **Orientation block** (top of `<html>`) — stack one-liner (11ty + Nunjucks +
   Tailwind v4 + GSAP + Sanity); "open the console for the motion story"; "this
   is intentional, not generated."
2. **Atomic composition** (at `<main>`) — the `views/` ladder
   (atoms→molecules→organisms→templates→pages); macros as the unit of reuse;
   components are imported without context, and `home.njk` passes page data to them as params;
   one concrete trace (`home.njk → HeroSection.render() → molecule → atom`).
3. **Layout contract** (at `<main class="…">`) — responsive class-map objects
   (`{base, sm, md, lg}`) piped through the `| classes` filter (config-as-data,
   not inline soup); how `home.njk` extends `base.njk`, using the `prelude` block
   and `layout*` variables for LCP control and preloader gating.
4. **Content / CMS seam** (near first Sanity-fed section) — collections wired
   once at page top; Sanity → 11ty → Nunjucks data flow at build time, zero
   client cost.
5. **Semantic & a11y posture** (at landmarks) — landmark/sectioning over `<div>`;
   skip-links; `aria-busy` during render; accessible even with utilities stripped.
6. **Choreography decoupling** (at a `data-*` element) — JS finds elements via
   `data-<section>-el`, never classes, so structure and motion edit independently.
7. **Performance decisions, in situ** — extend the existing render-blocking-font
   comments in `head.njk`; modulepreload gating; single emitted utility layer.

> Defects found while drafting this (dead `sizzle-background` import; stale links
> below to `hero`/`Preloader`/`Background`/`sizzle-background` that `home.njk` no
> longer uses; `metaDescription` placeholder) are tracked in Frontend task
> `fix-dev-channel-defects` per ADR 0005, not fixed here.
