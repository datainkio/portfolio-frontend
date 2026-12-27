/** @format */

/**
 * Checks the layout block contract and generates the inheritance diagram in
 * views/layouts/README.md from the template sources. Nunjucks silently drops a
 * block no ancestor defines, and markup outside blocks in a child template.
 *
 * USAGE:
 *   npm run build:layouts         check the rules, then write the README block
 *   npm run check:layouts         exit 1 on a rule violation or a stale block;
 *                                 never writes
 *   --views <dir>                 scan another views directory (skips the README)
 */

import fs from "node:fs";
import path from "node:path";
import { projectRoot } from "../lib/paths.js";

const args = process.argv.slice(2);
const check = args.includes("--check");
const viewsFlag = args.indexOf("--views");
if (viewsFlag !== -1 && !args[viewsFlag + 1]) {
  console.error("--views needs a directory");
  process.exit(1);
}
const viewsDir =
  viewsFlag === -1
    ? path.join(projectRoot, "views")
    : path.resolve(args[viewsFlag + 1]);
const layoutsDir = path.join(viewsDir, "layouts");
const templatesDir = path.join(viewsDir, "templates");

const rel = (file) => path.relative(viewsDir, file).split(path.sep).join("/");

const errors = [];
const report = (file, message) => errors.push(`${rel(file)}: ${message}`);

// SOURCES
const unique = (list) => [...new Set(list)];
const matches = (source, re) => [...source.matchAll(re)].map((m) => m[1]);

const cache = new Map();
function load(file) {
  if (!cache.has(file)) {
    const source = fs.readFileSync(file, "utf8").replace(/\{#[\s\S]*?#\}/g, "");
    const extendsTag = source.match(/\{%-?\s*extends\s+([\s\S]*?)\s*-?%\}/);
    cache.set(file, {
      file,
      source,
      extends: extendsTag ? extendsTag[1] : null,
      blocks: unique(matches(source, /\{%-?\s*block\s+(\w+)/g)),
    });
  }
  return cache.get(file);
}

/** The file a template extends, or null (after reporting) if unresolvable. */
function parentOf(node) {
  const literal = node.extends.match(/^(["'])(.+)\1$/);
  const target =
    literal &&
    (literal[2].startsWith("./") || literal[2].startsWith("../")
      ? path.resolve(path.dirname(node.file), literal[2])
      : path.join(viewsDir, literal[2]));
  if (!target || !fs.existsSync(target)) {
    report(node.file, `cannot resolve extends ${node.extends}`);
    return null;
  }
  return load(target);
}

/** Ancestors, nearest first; null if the chain can't be followed. */
function ancestors(node) {
  const chain = [];
  const seen = new Set([node.file]);
  for (let current = node; current.extends !== null; ) {
    current = parentOf(current);
    if (!current) return null;
    if (seen.has(current.file)) {
      report(node.file, "extends chain is circular");
      return null;
    }
    seen.add(current.file);
    chain.push(current);
  }
  return chain;
}

function scan(dir, skip) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const full = path.join(dir, entry.name);
    if (full === skip) return [];
    if (entry.isDirectory()) return scan(full, skip);
    return entry.name.endsWith(".njk") ? [full] : [];
  });
}

const layouts = scan(layoutsDir, path.join(layoutsDir, "partials"))
  .sort()
  .map(load);
const templates = scan(templatesDir).sort().map(load);
const files = [...layouts, ...templates];
if (!layouts.length) {
  console.error(`No layouts found in ${layoutsDir}`);
  process.exit(1);
}

// RULES
/** Text and output in a child template that sits outside every capturing tag. */
function strayMarkup(source) {
  let depth = 0;
  let last = 0;
  const stray = [];
  const keep = (end) => {
    const text = source.slice(last, end).trim();
    if (depth === 0 && text) stray.push(text);
  };
  for (const tag of source.matchAll(/\{%-?\s*(\w+)([\s\S]*?)-?%\}/g)) {
    const [whole, name, rest] = tag;
    keep(tag.index);
    last = tag.index + whole.length;
    if (name === "block" || name === "macro") depth++;
    else if (name === "set" && !rest.includes("=")) depth++;
    else if (/^end(block|macro|set)$/.test(name)) depth--;
  }
  keep(source.length);
  return stray.join(" ").replace(/\s+/g, " ");
}

for (const node of files) {
  if (node.extends === null) continue;

  // R1 (templates) and R2 (layouts): only a root layout introduces block names.
  const chain = ancestors(node);
  if (chain) {
    const defined = new Set(chain.flatMap((a) => a.blocks));
    const rule = layouts.includes(node) ? "R2" : "R1";
    for (const block of node.blocks.filter((b) => !defined.has(b))) {
      report(
        node.file,
        `${rule} block "${block}" is not defined by any ancestor, so Nunjucks drops it`,
      );
    }
  }

  // R3
  const stray = strayMarkup(node.source);
  if (stray) {
    report(node.file, `R3 markup outside blocks: ${stray.slice(0, 60)}`);
  }
}

// R4: a layoutXxx variable must be read by a root layout.
const roots = layouts.filter((node) => node.extends === null);
const assigned = (tagTargets) => tagTargets.split(",").map((n) => n.trim());
const setTag = /\{%-?\s*set\s+([\w\s,]+?)\s*(?:=[\s\S]*?)?-?%\}/g;

function isRead(name) {
  const word = new RegExp(`\\b${name}\\b`);
  return roots.some((root) =>
    word.test(
      root.source.replace(setTag, (tag, targets) =>
        assigned(targets).includes(name) ? "" : tag,
      ),
    ),
  );
}

for (const node of files) {
  const names = unique(
    matches(node.source, setTag)
      .flatMap(assigned)
      .filter((n) => /^layout[A-Z]\w*$/.test(n)),
  );
  for (const name of names.filter((n) => !isRead(n))) {
    report(node.file, `R4 "${name}" is set but no root layout reads it`);
  }
}

// DIAGRAM
const START = "<!-- layout-diagram:start -->";
const END = "<!-- layout-diagram:end -->";

function diagram() {
  const id = (node) =>
    `\`${path.relative(layoutsDir, node.file).split(path.sep).join("/")}\``;
  const sorted = [...layouts].sort(
    (a, b) =>
      (a.extends === null ? 0 : 1) - (b.extends === null ? 0 : 1) ||
      id(a).localeCompare(id(b), "en"),
  );
  const classes = sorted.map((node) => {
    const members = [
      ...unique(matches(node.source, /<([a-zA-Z][\w-]*)/g)),
      ...node.blocks.map(
        (b) => `${b}()${node.extends === null ? "" : " override"}`,
      ),
    ];
    if (!members.length) return `  class ${id(node)}`;
    return `  class ${id(node)} {\n${members.map((m) => `    ${m}`).join("\n")}\n  }`;
  });
  const links = sorted
    .filter((node) => node.extends !== null)
    .map((node) => [parentOf(node), node])
    .filter(([parent]) => layouts.includes(parent))
    .map(([parent, node]) => `  ${id(parent)} <|-- ${id(node)}`);
  return `classDiagram\n  direction TB\n\n${classes.join("\n\n")}\n\n${links.join("\n")}`;
}

if (viewsFlag === -1) {
  const readme = path.join(layoutsDir, "README.md");
  const current = fs.readFileSync(readme, "utf8");
  const start = current.indexOf(START);
  const end = current.indexOf(END);
  if (start === -1 || end < start) {
    report(readme, `missing the ${START} / ${END} markers`);
  } else {
    const next = `${current.slice(0, start)}${START}\n\n\`\`\`mermaid\n${diagram()}\n\`\`\`\n\n${current.slice(end)}`;
    if (!check) {
      fs.writeFileSync(readme, next);
      console.log("Wrote the layout diagram to views/layouts/README.md");
    } else if (next !== current) {
      report(readme, "diagram is stale; run npm run build:layouts");
    }
  }
}

// parentOf runs for both the rules and the diagram, so messages can repeat.
if (errors.length) {
  console.error(unique(errors).join("\n"));
  process.exit(1);
}
console.log(`Layout contract holds (${files.length} files)`);
