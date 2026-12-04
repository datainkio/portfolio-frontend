/** @format */

/**
 * SVG Filters for Eleventy
 *
 * Provides SVG processing utilities for template rendering:
 * - Removal of hard-coded fill attributes
 * - Removal of hard-coded stroke attributes
 *
 * USAGE IN TEMPLATES:
 * {{ svgString | clearSVGFills }}          {# Remove hard-coded fill attributes #}
 * {{ svgString | clearSVGStrokes }}        {# Remove hard-coded stroke attributes #}
 */

export default function (eleventyConfig) {
  eleventyConfig.addFilter("clearSVGFills", clearSVGFills);
  eleventyConfig.addFilter("clearSVGStrokes", clearSVGStrokes);
}

/**
 Remove hard-coded fills from any SVG element.

  Removes:
    fill="#000"
    fill='red'
    fill = "#fff"

  Preserves:
    fill-rule
    fill-opacity
    fill-rule="evenodd"
 * @param {string} source- The SVG string to process
 * @returns {string} The processed SVG string with styles replaced by classes
 *
 * EXAMPLE:
 * {{ svgString | replaceStylesWithClasses }}
 * => "<svg class="w-6 h-6 text-neutral-500">...</svg>"
 */
export function clearSVGFills(source) {
  return source.replace(/\sfill\s*=\s*["'][^"']*["']/g, "");
}

/**
 * Remove hard-coded strokes from any SVG element.
 *
 * Removes:
 *   stroke="#000"
 *   stroke='red'
 *   stroke = "#fff"
 *
 * Preserves:
 *   stroke-width
 *   stroke-opacity
 *   stroke-linecap="round"
 * @param {string} source - The SVG string to process
 * @returns {string} The processed SVG string with stroke attributes removed
 */
export function clearSVGStrokes(source) {
  return source.replace(/\sstroke\s*=\s*["'][^"']*["']/g, "");
}
