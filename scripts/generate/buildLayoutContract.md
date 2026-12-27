---
description: Sidecar for buildLayoutContract.js — checks the layout block contract and generates the inheritance diagram in views/layouts/README.md from the template sources.
type: script
tags:
  - layouts
  - nunjucks
  - tooling
links:
  - "[Layouts](../../views/layouts/README.md)"
---

# buildLayoutContract.js

Checks the block contract between `views/layouts/` and `views/templates/`, and
writes the Mermaid class diagram in
[`views/layouts/README.md`](../../views/layouts/README.md).

Nunjucks silently drops a `{% block %}` that no ancestor defines, and silently
drops markup written outside blocks in a template that uses `extends`. Without
this check, nothing fails when that happens.

## Rules

- R1: every block in a template that extends is defined by an ancestor.
- R2: the same for layouts, so only a root layout introduces a block name.
- R3: a file that extends has no markup or output outside blocks, `set`
  captures and macros.
- R4: every `layoutXxx` variable set anywhere is read by a root layout, which
  catches a misspelled name.

Each violation prints as `file: message`, with the path relative to `views/`.

The script reads the sources with regular expressions, not the Nunjucks parser,
which rejects the site's custom tags such as `loremPars`. `layouts/partials/` is
not scanned.

## Usage

```bash
npm run build:layouts   # check the rules and write the diagram
npm run check:layouts   # exit 1 on a violation or a stale diagram; never writes
node scripts/generate/buildLayoutContract.js --views <dir>   # rules only, on another tree
```

`check:layouts` runs in `npm run validate`, and `build:readme` rebuilds the
diagram. The diagram lists the HTML elements written in each layout file (not in
its partials) and its blocks. Edit the templates, not the generated block.
