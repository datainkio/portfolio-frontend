---
description: "Defines Nunjucks macro: render."
type: template
links:
  - "[stats](../../molecules/stats/stats.md)"
  - "[printmarks](../../molecules/printmarks.md)"
---

# Impact

Defines Nunjucks macro: `render`.

## Template

- Source: [[impact.njk]]
- Path: `views/organisms/section/impact.njk`

## Purpose

The homepage statistics section, between Hero and Work. It was part of the Work section until 2026-12-02. It renders a visible `<h2>` ("Impact"), then the featured statistics as a `<dl aria-label="Impact">` grid on the graph-paper background, framed by the print marks molecule (margin, bleed and trim marks only). The grid is two columns, four from `md`, each item reading value, label, description.

It renders nothing when there are no statistics, so an empty section never appears. The choreography controller (`organisms/impact/Impact.js`) no-ops when the DOM is missing.

## Params

| Param        | Type   | Description                                                                                          |
| ------------ | ------ | ---------------------------------------------------------------------------------------------------- |
| `id`         | string | Section id. Defaults to `impact`.                                                                    |
| `copy`       | object | `heading` (defaults to "Impact") is the `h2` text.                                                   |
| `statistics` | array  | Featured statistics (`cms.featuredStatistics`: `label`, `value`, `description`). Empty renders nothing. |
| `classes`    | string | Extra classes for the `<section>`.                                                                   |
| `headingId`  | string | Id for the heading and `aria-labelledby`. Defaults to `<id>-heading`, so it never duplicates the section id. |

## Choreography hooks

JS binds to `data-impact-el` attributes (`IMPACT_SELECTORS.elementAttribute`), never classes:

| Role      | Element                                                                                                  |
| --------- | -------------------------------------------------------------------------------------------------------- |
| `header`  | The `<header>` holding the heading.                                                                      |
| `heading` | The `<h2>`.                                                                                              |
| `frame`   | The wrapper `<div>` that positions the print marks. A `<div>` because no sectioning element fits.       |
| `item`    | Each statistic's `<div>`, set through the stats molecule's `itemAttrs` param.                            |

## Relationships

- Imports:
  - [[stats.njk]]
  - [[printmarks.njk]]
- Used by:
  - [[home.njk]]
- Motion: [[Impact]]

## Notes for Future Maintenance

- Keep this sidecar in sync when the template signature changes.
- Preserve semantic HTML and accessibility attributes when editing.
