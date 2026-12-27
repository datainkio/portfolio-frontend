---
description: "Folder README for ia/: the route files and the templates they render through."
permalink: false
eleventyExcludeFromCollections: true
---

# Information architecture

Route files. Each Markdown file here is one route, or one paginated family of routes. Its frontmatter names a page template in `views/templates/` and a permalink. The file carries no layout markup of its own.

Eleventy renders every file under `ia/` as Nunjucks, so a broken import or stray template tag here fails the build. This README sets `permalink: false` so it isn't published.

## What's here

| File | URL | Template |
| --- | --- | --- |
| `index.md` | `/` | `home` |
| `about.md` | `/about/` | `article` |
| `user-guide.md` | `/user-guide/` | `article` |
| `contact.md` | `/contact/` | `contact` |
| `projects.md` | `/work/` | `projects` |
| `project.md` | `/case-studies/<slug>/`, one per project | `project` |
| `posts.md` | `/posts/`, ten posts per page | `posts` |
| `post.md` | `/posts/<slug>/`, one per post | `post` |
| `site-page.md` | one per Sanity site page, including `/404.html` | `site-page` |
| `docs/index.md` | `/docs/` | `docs` |

- `site-page.11tydata.js` - computes the navigation entry for each site page
- `docs/` - the documentation reference; `docs/docs.json` gives its pages the `cols-2-before` layout
- `_static/` - the web manifest
- `sitemap.canvas` - site map for Obsidian

## How it connects

Each arrow reads "renders through". A route file names its template with `layout:`, and the template extends a layout from `views/layouts/`.

```mermaid
flowchart LR
  subgraph routes["ia/"]
    index[index.md]
    about[about.md]
    guide[user-guide.md]
    contact[contact.md]
    projects[projects.md]
    project[project.md]
    posts[posts.md]
    post[post.md]
    sitePage[site-page.md]
    docsIndex[docs/index.md]
    docsRef[docs/ reference pages]
  end

  subgraph templates["views/templates/"]
    tHome[home.njk]
    tArticle[article.njk]
    tContact[contact.njk]
    tProjects[projects.njk]
    tProject[project.njk]
    tPosts[posts.njk]
    tPost[post.njk]
    tSitePage[site-page.njk]
    tDocs[docs.njk]
  end

  subgraph layouts["views/layouts/"]
    base[base.njk]
    landing[landing.njk]
    cols2[cols-2-before.njk]
  end

  index --> tHome
  about --> tArticle
  guide --> tArticle
  contact --> tContact
  projects --> tProjects
  project --> tProject
  posts --> tPosts
  post --> tPost
  sitePage --> tSitePage
  docsIndex --> tDocs
  docsRef --> cols2

  tHome --> base
  tArticle --> base
  tProject --> base
  tPost --> base
  tSitePage --> base
  tContact --> landing
  tProjects --> landing
  tPosts --> landing
  tDocs --> cols2

  landing --> base
  cols2 --> base
```

Pages in the `docs/` reference can name their own template in frontmatter; those that don't use the `cols-2-before` layout directly.

## See also

- [Templates](../views/templates/README.md)
- [Layouts](../views/layouts/README.md)
- [Docs](docs/README.md)
