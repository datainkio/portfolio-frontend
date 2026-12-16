---
description: "Defines Nunjucks macro: render."
type: template
links:
  - "[heading](../../atoms/heading.md)"
  - "[cta](../../atoms/cta.md)"
  - "[stats](../stats/stats.md)"
  - "[trim-marks](../../atoms/printmarks/trim-marks.md)"
---

# Card

Defines Nunjucks macro: `render`.

## Template

- Source: [[card.njk]]
- Path: `views/molecules/card/card.njk`

## Purpose

Encapsulates reusable markup as Nunjucks macros for use by other templates.

When a truthy `url` param is passed, the card footer renders a **"View More"**
CTA (via [[cta.njk]]) linking to the associated case study. The guard is
`{% if url %}`, so callers that omit `url` render no link. For project cards the
`url` is supplied upstream by the data transforms (see [[home|home.js transform]]
and `resolveProjectCardUrl`), not built in the template.

## Card media: image, or video over image

The `<figure>` renders one of two elements, never both:

- **`video` param absent** — an `<img>` from `image`, exactly as before.
- **`video` param present** — a `<video>` whose `poster` is `video.poster.url` if the asset carries its own still, otherwise the `image` param. The image is therefore always required, even for video cards; it is the poster and the fallback, not a redundant second asset.

Both elements share the same `width`/`height` (taken from the image dimensions) and the same classes, so the aspect ratio and layout stability are identical across the two branches.

The video is **decorative**: `aria-hidden="true"`, `tabindex="-1"`, no `controls`, always `playsinline`. The accessible name for the card comes from the heading. Playback attributes (`muted`, `loop`) render unless the data explicitly says `false`. Autoplay intent (`video.autoplay != false`) renders as `data-play-in-view`, not `autoplay`: `autoplay` overrides `preload="none"` and would fetch every card video at once. [deferred-videos.js](../../../js/preloader/deferred-videos.js) assigns the `src` and plays the video as the card nears the viewport, and pauses it when the card leaves.

### Reduced motion

The `<video>` ships with no `src` — only `data-src` plus `data-defer-video`, hydrated later by [[deferred-videos]]. It is additionally marked `data-motion-optional`, which tells that hydrator to skip it entirely when `prefers-reduced-motion: reduce` matches. With no source ever assigned the element renders its poster and stays still, so the reduced-motion fallback is the absence of an action rather than an extra code path. Videos without `data-motion-optional` (e.g. the sizzle background) hydrate as they always have.

## Motion

Card motion is choreographed and responsive to breakpoint:

- **base–md**: sticky figure (sticky.js) — the figure pins to the viewport while the body scrolls over it
- **lg+**: static (default scrolling) — no card motion; the parallax variant (parallax.js) stays selectable through `?cardVariant=parallax`. Visually the card reads as one panel in the order header, figure, description, footer: the body is `lg:contents` and the children are ordered with `lg:order-*` classes on the article's flex column, without changing the DOM.
- **xl+**: the article is a two-column grid (`xl:grid xl:grid-cols-2 xl:gap-4`) in place of the flex column; the `order-*` classes still set the sequence. The header keeps its base `col-span-5`, wider than the two columns, so it takes the first row alone. The figure and the description (`xl:col-span-1`) share the second row, and the footer (`col-span-full`) takes the third.
- **reduced motion**: all motion disabled; card renders from CSS alone

See [[Card.js]] for the organism controller and [[card-motion.js]] for the motion factories.

## Press marks

At `lg` and up the card carries printer's marks in a `[data-card-el="marks"]` layer: crop marks at the four corners, a vertical slug line, a registration mark and a colour strip, all placed against the article's edges. The layer is decorative (`aria-hidden`) and hidden below `lg`, where the article is not the sheet.

- **Slug line:** a two-digit number, then the `slug` param. Without `slug` it falls back to the first name in `byline`. [[project.njk]] passes the project's industry.
- **Number:** a CSS counter named `project`. [[project-cards.njk]] resets it on the list and increments it on each item, so a card rendered outside that list shows `00`.

## Role in the System

Classified as a **component** at the atomic **molecule** level based on its location under `views/`.

## Params

| Param          | Type             | Description                                                                                                                                                                                            |
| -------------- | ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`        | string           | Heading text. Also the image `alt` fallback.                                                                                                                                                           |
| `headingLevel` | number           | Heading level. Defaults to 3.                                                                                                                                                                          |
| `byline`       | string           | Small text rendered above the heading.                                                                                                                                                                 |
| `description`  | string           | Visually hidden description (`sr-only`).                                                                                                                                                               |
| `meta`         | array            | Rows of `{ key, value }` passed to the stats molecule. Omitted when empty.                                                                                                                             |
| `image`        | object or string | Sanity image (`asset.url`, `asset.metadata.dimensions`, `alt`), an object with `src` or `url`, or a URL string. Used as the media when there is no `video`. Width and height come from its dimensions. |
| `video`        | object           | Optional. `url` (or `videoUrl`) plus `poster.url`. Replaces the image as the media; the image is the poster fallback. `muted`, `loop`, and `autoplay` are on unless set to `false`.                    |
| `url`          | string           | Adds a "View" link in the footer.                                                                                                                                                                      |
| `eager`        | boolean          | Loads the image eagerly. Defaults to `false` (lazy).                                                                                                                                                   |
| `classes`      | string           | Appended as-is to the root `<article>`. No `classes` filter.                                                                                                                                           |
| `styles`       | object           | Slot map. See the slot table.                                                                                                                                                                          |

| Slot    | Element                                                       |
| ------- | ------------------------------------------------------------- |
| `image` | The media element: `<img>`, or `<video>` when `video` is set. |

## Relationships

- Imports:
  - [[heading.njk]]
  - [[cta.njk]]
  - [[stats.njk]]
  - [[trim-marks.njk]]
- Likely used by:
  - Unknown

## Notes for Future Maintenance

- Keep this sidecar documentation in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
- Run `npm run build` (or `npm start`) after structural changes to validate the Eleventy build.

## Open Questions

- Are the inferred data dependencies complete, or are some supplied indirectly (front matter, computed data, Sanity)?
