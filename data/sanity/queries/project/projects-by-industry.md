---
description: GROQ query definition registered as an Eleventy collection (Projects by industry).
status: stable
tags:
  - cms
  - queries
aliases:
  - Projects by industry query
links:
  - "[[data/sanity/queries/README|queries]]"
  - "[[projectCardProjection]]"
---

# Projects by industry query

GROQ query definition fetched by the service layer and registered as the **`projectsByIndustry`** Eleventy
collection.

| Export                    | Collection id        |
| ------------------------- | -------------------- |
| `projectsByIndustryQuery` | `projectsByIndustry` |

- Projection: [[projectCardProjection]]
- Order: industries by title; the projects in each by `orderRank asc`, then title. `orderRank` is
  the drag order set in the Studio under Projects > Project Order or Core > Projects.

## Source

- Path: `data/sanity/queries/project/projects-by-industry.js`

Related: [[data/sanity/queries/README|queries]], [[queries]]
