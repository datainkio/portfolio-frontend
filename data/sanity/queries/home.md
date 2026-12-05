---
description: GROQ query definition registered as an Eleventy collection (Home).
status: stable
tags:
  - cms
  - queries
aliases:
  - Home query
links:
  - "[[data/sanity/queries/README|queries]]"
---

# Home query

GROQ query definition fetched by the service layer and registered as the **`home`** Eleventy
collection.

| Export      | Collection id |
| ----------- | ------------- |
| `homeQuery` | `home`        |

## Impact section copy

The query returns `impactHeading` (plain text) and `impactBody` (Portable Text, with each
inline image's asset resolved to `url` and `description`, the same shape as `workBody`).
The home transform serializes `impactBody` to `impactBodyHtml` (added 2026-12-03).

## Source

- Path: `data/sanity/queries/home.js`

Related: [[data/sanity/queries/README|queries]], [[queries]]
