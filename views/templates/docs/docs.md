---
description: Renders the documentation landing at /docs/ with a list of its child pages.
type: template
links:
  - "[landing](../../layouts/landing.md)"
  - "[doc-pages](../../molecules/list/doc-pages.md)"
---

# Docs

Renders a top-level Eleventy page: the documentation landing at `/docs/`.

## Template

- Source: [[docs.njk]]
- Path: `views/templates/docs/docs.njk`

## Purpose

Extends the landing template with a list of the documentation's child pages, rendered by the `doc-pages` molecule. Each item shows the page title as a link and its abstract. The landing header supplies the page title and intro copy.

## Role in the System

Classified as a **page type** at the atomic **template** level based on its location under `views/`.

## Data and Context

- `collections.sitePages` filtered to records whose `navParent` is `"Docs"`, in collection order, which is the drag order set in the Studio in the Order tab of the Documentation landing page (`orderRank`, then title). Passes `title`, `url` and `abstract` of each to [[doc-pages.njk]] as `pages`. The abstract paragraph is omitted when empty.
- Page copy (`title`, `pageBody`, `metaDescription`) comes from `cms.documentationLanding` via [ia/docs/index.md](../../../ia/docs/index.md).

## Relationships

- Extends:
  - [[landing.njk]]
- Imports:
  - [[doc-pages.njk]]

## Notes for Future Maintenance

- The list is built from `navParent`, set by `data/sanity/transforms/sitePage.js`. A new top-level docs page appears automatically.
- Keep this sidecar in sync when the template signature changes.
