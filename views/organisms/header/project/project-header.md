---
description: "Macro that renders the project page header: industry, title, abstract, and featured image."
type: template
links:
  - "[media](../../../molecules/figure/media.md)"
  - "[Component API spec](../../../../specs/views/component-api.views-spec.md)"
---

# Project Header

Macro that renders the project page's `<header>`: the industry caption, the `h1` title, the abstract, and the featured image.

## Template

- Source: [[project-header.njk]]
- Path: `views/organisms/header/project/project-header.njk`

## Macro Signature

```njk
{% import "organisms/header/project/project-header.njk" as ProjectHeader %}
{{ ProjectHeader.render({ project: project }) }}
```

| Param     | Type                           | Required | Description                                                                                         |
| --------- | ------------------------------ | -------- | --------------------------------------------------------------------------------------------------- |
| `project` | object                         | Yes      | Project page object. Reads `industry.title`, `title`, `abstract`, `featuredImage`, `featuredVideo`. |
| `classes` | string \| variant map \| array | No       | Appended to the `<header>` root.                                                                    |

Follows the [Component API spec](../../../../specs/views/component-api.views-spec.md).

## Relationships

- Used by: [[project.njk|templates/project/project.njk]]
- Imports: [[media.njk|molecules/figure/media.njk]] (featured image)

Project metadata and the STAR summary render at page level in `project.njk`, not in this header.

## Featured media

The header shows the project's video when `featuredVideo` has a `url` (uploaded file) or a `videoUrl` (external), and the featured image otherwise (2026-12-05). Both go through [[media.njk]], which gives video precedence.

- The video plays muted and looped while it is in view and pauses when it leaves (`autoplay: true` on the media figure, handled by `js/preloader/deferred-videos.js`). It keeps its controls, so it can be paused.
- Under reduced motion it loads and does not start; the visitor can play it from the controls.
- The poster is the video's own poster, else the featured image, requested at 1600px wide.
- `alt` and `caption` come from the featured image first, then from the video record.
