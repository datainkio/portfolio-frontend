---
description: "Defines Nunjucks macro: render. Lists documentation pages as linked titles with abstracts."
type: template
links:
  - "[link](../../atoms/link/link.md)"
  - "[docs](../../templates/docs/docs.md)"
---

# Doc Pages

Defines Nunjucks macro: `render`.

## Template

- Source: [[doc-pages.njk]]
- Path: `views/molecules/list/doc-pages.njk`

## Purpose

Renders a list of documentation pages. Each item is an `<article>` with the page title as a linked heading and, when present, its abstract.

## Role in the System

Classified as a **component** at the atomic **molecule** level based on its location under `views/`.

## Params

| Param          | Type   | Description                                                                                         |
| -------------- | ------ | --------------------------------------------------------------------------------------------------- |
| `pages`        | array  | Records with `title`, `url` and optional `abstract`. A record without a `title` or `url` is skipped. |
| `headingLevel` | number | Heading level of each title. Default `2`.                                                           |
| `label`        | string | `aria-label` of the list. Default `Documentation pages`.                                            |
| `classes`      | any    | Merged onto the `<ul>` ahead of the list's own classes.                                             |

Nothing renders when `pages` is empty.

## Layout

The list is a grid item of its parent: `col-span-full`, and `lg:col-span-6`. Items are separated by a bottom border.

## Usage

```njk
{% import "molecules/list/doc-pages.njk" as DocPages %}
{{ DocPages.render({ pages: pages }) }}
```

## Relationships

- Imports:
  - [[link.njk]]
- Used by:
  - [[docs.njk]]

## Notes for Future Maintenance

- The macro does not filter or order: the caller passes the records it wants listed, in order.
- Keep this sidecar in sync when the macro signature changes.
