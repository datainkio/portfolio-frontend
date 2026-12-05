/** @format */

/**
 * String Filters for Eleventy
 *
 * Provides text processing utilities for template rendering:
 * - Markdown conversion with HTML support
 * - String truncation for preview text
 * - Case transformation
 * - HTML class injection into rendered markdown
 *
 * USAGE IN TEMPLATES:
 * {{ description | markdownify }}         {# Markdown to HTML #}
 * {{ title | truncate(50) }}              {# Shorten with ellipsis #}
 * {{ body | prettify("prose prose-lg") }} {# Markdown with classes #}
 * {{ text | uppercase }}                  {# UPPERCASE TEXT #}
 */

import markdownIt from "markdown-it";
import * as cheerio from "cheerio";

export default function (eleventyConfig) {
  /**
   * Convert a string to uppercase.
   */
  eleventyConfig.addFilter("uppercase", (str) => {
    return str.toUpperCase();
  });

  eleventyConfig.addFilter("truncate", truncate);
  // `markdownify(true)` also gives headings ids, keyed by the current page.
  eleventyConfig.addFilter(
    "markdownify",
    function (markdownString, headingIds) {
      return markdownify(
        markdownString,
        headingIds ? this.page?.url : undefined,
      );
    },
  );
  // Page content: Eleventy's markdown library, for /docs/ pages only.
  eleventyConfig.amendLibrary("md", (md) =>
    headingIdsRule(md, (env) => env?.page?.url),
  );
  eleventyConfig.on("eleventy.before", () => usedHeadingIds.clear());
  eleventyConfig.addFilter("dropcap", dropcap);
  eleventyConfig.addFilter("prettify", prettify);
  eleventyConfig.addFilter("classes", classes);
  eleventyConfig.addFilter("slugify", slugify);
}

/**
 * Truncate a string to a specific length and add ellipsis.
 * @param {string} str - The string to truncate
 * @param {number} length - Maximum length before truncation
 * @returns {string} Truncated string with "..." appended if truncated
 *
 * EXAMPLE:
 * {{ "This is a long title" | truncate(10) }}
 * => "This is a ..."
 */
export function truncate(str, length) {
  return str.length > length ? str.substring(0, length) + "..." : str;
}

/**
 * Wrap the first visible character of a string or HTML fragment in a <span>,
 * so a drop cap can take styles that ::first-letter ignores (width, height,
 * aspect-ratio, display).
 *
 * The first character is the first non-whitespace character outside a tag, so
 * plain text and HTML both work: in "<p>First…</p>" it is the "F" inside the
 * <p>. An HTML entity (&amp;) counts as one character. Input with no text is
 * returned unchanged.
 *
 * The <span> always carries DROPCAP_GEOMETRY, the classes that make it a
 * left-floated square one line tall. Callers pass only the look: font, size,
 * colour, border, margin.
 *
 * The result is HTML: pipe it through `safe`. Plain text is not escaped here,
 * so only pass text you would already render with `safe`.
 *
 * @param {string} html - Plain text or HTML content to process
 * @param {string} styles - Look classes added after the geometry classes
 * @returns {string} The content with its first character wrapped
 *
 * EXAMPLE:
 * {{ article.body | dropcap("text-6xl font-bold mr-2") | safe }}
 * => "<p><span class="float-left grid place-items-center aspect-square h-[1em] leading-none text-6xl font-bold mr-2">F</span>irst paragraph...</p>"
 */
// Tailwind reads these from the rendered pages in _site, so keep each one a
// complete class name with no characters that HTML would escape (&, <, >, ").
const DROPCAP_GEOMETRY =
  "float-left grid place-items-center aspect-square h-[1.25em] leading-none";

export function dropcap(html, styles = "") {
  if (typeof html !== "string") return html;

  // Skip leading tags, comments and whitespace, then take one entity or one
  // code point (the `u` flag keeps a surrogate pair together).
  const match = html.match(/^((?:\s+|<[^>]*>)*)(&#?\w+;|[^<])/u);
  if (!match) return html;

  const [whole, lead, character] = match;
  const look = String(styles ?? "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;");
  const classes = look ? `${DROPCAP_GEOMETRY} ${look}` : DROPCAP_GEOMETRY;

  return `${lead}<span class="${classes}">${character}</span>${html.slice(whole.length)}`;
}

/**
 * Convert a markdown string to HTML.
 * Supports:
 * - Inline formatting (bold, italic, links)
 * - Code blocks and inline code
 * - Lists and nested lists
 * - Line breaks (single \n becomes <br>)
 * - URL auto-linking
 *
 * @param {string} markdownString - Markdown content to convert
 * @returns {string} HTML output safe for template rendering
 *
 * EXAMPLE:
 * {{ "**Bold** and *italic* text" | markdownify }}
 * => "<p><strong>Bold</strong> and <em>italic</em> text</p>"
 */
export function markdownify(markdownString, pageUrl) {
  const md = new markdownIt({
    html: false, // Don't allow raw HTML in markdown
    breaks: true, // Convert \n to <br> in paragraphs
    linkify: true, // Auto-link URLs
    typographer: true, // Smart quotes and dashes
  });

  if (pageUrl) headingIdsRule(md, () => pageUrl);

  return md.render(markdownString);
}

/** Ids handed out so far, by page URL. Every render path shares it, so a page
 * that renders markdown more than once never repeats an id. */
const usedHeadingIds = new Map();

/**
 * markdown-it rule: give each heading without an id the slug of its text.
 * A repeat on the same page gets -2, -3. Acts only when `getUrl(env)` returns
 * a URL under /docs/, so no other page changes.
 *
 * @param {object} md - markdown-it instance
 * @param {(env: object) => string | undefined} getUrl - the page URL for a render
 */
export function headingIdsRule(md, getUrl) {
  md.core.ruler.push("heading_ids", (state) => {
    const url = getUrl(state.env);
    if (typeof url !== "string" || !url.startsWith("/docs/")) return;
    const used =
      usedHeadingIds.get(url) ?? usedHeadingIds.set(url, new Set()).get(url);
    state.tokens.forEach((token, i) => {
      if (token.type !== "heading_open" || token.attrGet("id")) return;
      const text = (state.tokens[i + 1].children ?? [])
        .filter((t) => t.type === "text" || t.type === "code_inline")
        .map((t) => t.content)
        .join("");
      const base = slugify(text);
      if (!base) return;
      let id = base;
      for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
      used.add(id);
      token.attrSet("id", id);
    });
  });
}

/**
 * Convert markdown to HTML and add CSS classes to paragraph elements.
 * Useful for applying prose styling classes to generated content.
 *
 * @param {string} markdownString - Markdown content to convert
 * @param {string} parClasses - CSS classes to add to <p> elements
 * @returns {string} HTML with classes applied
 *
 * EXAMPLE:
 * {{ article.body | prettify("text-neutral-700 leading-relaxed") }}
 * => "<p class="text-neutral-700 leading-relaxed">First paragraph...</p>"
 */
export function prettify(markdownString, parClasses) {
  const $ = cheerio.load(markdownify(markdownString));
  $("p").addClass(parClasses);
  return $.html();
}

/**
 * Flatten a class-variants object into a single space-delimited string.
 *
 * Designed for managing Tailwind responsive variants keyed by breakpoint
 * (e.g. base, sm, md, lg, xl), but accepts any plain object whose values
 * are strings or arrays of strings. Insertion order is preserved.
 * Non-string/empty values are skipped, and internal whitespace is
 * collapsed so the result is safe to drop directly into `class="…"`.
 *
 * @param {object|string} variants - Class-variants object, or a string
 *   (returned trimmed for convenience when callers may pass either).
 * @returns {string} Space-delimited class string.
 *
 * EXAMPLE:
 * {% set header = {
 *   "base": "flex items-center",
 *   "sm":   "gap-4",
 *   "md":   "gap-6",
 *   "lg":   "",
 *   "xl":   "gap-10"
 * } %}
 * <header class="{{ header | classes }}">
 * => <header class="flex items-center sm:gap-4 md:gap-6 xl:gap-10">
 */
export function classes(variants) {
  if (variants == null) return "";
  if (typeof variants === "string") return variants.trim().replace(/\s+/g, " ");
  if (Array.isArray(variants)) {
    return variants
      .map((v) => classes(v))
      .filter(Boolean)
      .join(" ");
  }
  if (typeof variants !== "object") return "";

  return Object.entries(variants)
    .map(([key, value]) => {
      if (!value) return "";
      const str =
        typeof value === "string"
          ? value.trim().replace(/\s+/g, " ")
          : classes(value);
      if (!str) return "";
      if (key === "base") return str;
      return str
        .split(" ")
        .map((cls) => `${key}:${cls}`)
        .join(" ");
    })
    .filter(Boolean)
    .join(" ");
}

/**
 * Convert a string to a URL-safe slug.
 *
 * EXAMPLE:
 * {{ "Getting Started!" | slugify }}
 * => "getting-started"
 */
export function slugify(str) {
  return String(str ?? "")
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
