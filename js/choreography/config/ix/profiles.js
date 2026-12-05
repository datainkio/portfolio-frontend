/**
 * Breakpoint Motion Profiles
 *
 * Defines timeline and trigger capabilities per breakpoint tier.
 * `reduced` always takes precedence over breakpoint profiles.
 *
 * timeline channel:
 *   enabled - gates timeline playback and scroll trigger binding for sections
 *
 * trigger channel:
 *   enabled - gates ScrollTrigger binding for sections (consumed by
 *             AbstractSection._applyResponsiveLifecycle).
 *
 * NOTE: trigger capability flags (scrub/pin/once) are intentionally NOT defined here.
 * They are owned by each section's base trigger config (e.g. HERO_TRIGGER), which lives in
 * the organism's *Triggers.js, and are not breakpoint-varying. If per-breakpoint capability is ever needed, merge profile.trigger
 * over _getTriggerDefaults() in AbstractSectionTriggers.bind() and reintroduce them.
 */
import { getActiveBreakpoint } from "./breakpoints.js";
export const ACCESSIBILITY_SETTINGS = {
  testReducedMotion: false, // dev override: force reduced motion on regardless of OS setting (see ReducedMotionHandler._setup)
  // TODO: deprecate the above in favor of a query param override, which would be more flexible and less likely to be accidentally left on in dev
  // Issue URL: https://github.com/datainkio/portfolio-frontend/issues/148
  // reducedMotionDuration: 0.1, // seconds
  // reducedMotionStagger: 0.05, // seconds
  // reducedMotionEase: "none", // no easing for reduced motion
};
const MOTION_PROFILES = Object.freeze({
  reduced: {
    timeline: { enabled: false },
    trigger: { enabled: false },
  },
  base: {
    timeline: { enabled: true },
    trigger: { enabled: true },
  },
  sm: {
    timeline: { enabled: true },
    trigger: { enabled: true },
  },
  md: {
    timeline: { enabled: true },
    trigger: { enabled: true },
  },
  lg: {
    timeline: { enabled: true },
    trigger: { enabled: true },
  },
  xl: {
    timeline: { enabled: true },
    trigger: { enabled: true },
  },
});

/**
 * Section-Specific Motion Overrides
 *
 * Shallow-merged over the matching MOTION_PROFILES entry by resolveSectionMotionProfile.
 * Only include keys that differ from the global profile default.
 *
 * animation channel:
 *   variant - selects which animation implementation to run.
 *             Values are section-defined; Card supports 'clip', 'fade', 'parallax', 'throw' and 'deal'.
 */
// "static" = card motion intentionally OFF (development baseline), distinct from
// the a11y `reduced` state. Both channels disabled so Card.js takes its
// Issue URL: https://github.com/datainkio/portfolio-frontend/issues/147
// static-reset branch (clearProps:all) for ALL users — not only those with
// prefers-reduced-motion. Pair with the `?cardVariant=` live override in
// resolveSectionMotionProfile to flip a real variant on without editing this file.
const CARD_STATIC_PROFILE = Object.freeze({
  animation: { variant: "static" },
  timeline: { enabled: false },
  trigger: { enabled: false },
});

const CARD_STICKY_PROFILE = Object.freeze({
  animation: { variant: "sticky" },
  timeline: { enabled: true },
  trigger: { enabled: true },
});

const CARD_PARALLAX_PROFILE = Object.freeze({
  animation: { variant: "parallax" },
  timeline: { enabled: true },
  trigger: { enabled: true },
});

// Same override at every breakpoint tier (base → xl). `reduced` is not a tier
// and stays an explicit key where a section sets it.
const allBreakpoints = (value) => ({
  base: value,
  sm: value,
  md: value,
  lg: value,
  xl: value,
});

export const SECTION_OVERRIDES = Object.freeze({
  card: {
    // Variant 01 (below lg): figure sticks to the viewport top while the body
    // scrolls over it. See specs/animation/project-card-responsiveness.md.
    // Variant 02 (lg+): static (default scrolling); the parallax variant remains
    // available through the `?cardVariant=parallax` override.
    reduced: { animation: { variant: "reduced" } },
    base: CARD_STICKY_PROFILE,
    sm: CARD_STICKY_PROFILE,
    md: CARD_STICKY_PROFILE,
    lg: CARD_STATIC_PROFILE,
    xl: CARD_STATIC_PROFILE,
  },
  work: {
    // reduced: { animation: { variant: "reduced" } },
    ...allBreakpoints({ animation: { variant: "reduced" } }),
  },
  hero: {
    reduced: { animation: { variant: "reduced" } },
    ...allBreakpoints({ animation: { variant: "split" } }),
  },
  process: {
    reduced: { animation: { variant: "reduced" } },
    ...allBreakpoints({ animation: { variant: "ui-components-loop" } }),
  },
  awards: {
    ...allBreakpoints({ animation: { variant: "reduced" } }),
    reduced: {
      animation: { variant: "reduced" },
    },
  },
  video: {
    // Two-point perspective tilt after the reveal (lg+ only). Below lg —
    // narrow viewports — the background stays flat for MTP. Gated by width, not
    // orientation: a portrait viewport 1024px+ wide (lg) still tilts.
    // No `reduced` key on purpose: reduced motion changes how the tilt arrives
    // (snapped, not tweened), not whether it applies, so BackgroundVideo
    // resolves the breakpoint tier's variant with reduced motion set aside.
    // See specs/animation/background-video-perspective-spec.md.
    ...allBreakpoints({ animation: { variant: "flat" } }),
    sm: { animation: { variant: "perspective" } },
    md: { animation: { variant: "perspective" } },
    lg: { animation: { variant: "perspective" } },
    xl: { animation: { variant: "perspective" } },
  },
});

/**
 * Get the active motion profile key from matchMedia conditions.
 *
 * Reduced motion always overrides the breakpoint profile. The dev override
 * ACCESSIBILITY_SETTINGS.testReducedMotion forces the `reduced` profile on
 * regardless of the OS `prefers-reduced-motion` condition — this is the single
 * chokepoint every section and card resolves through, so honoring it here makes
 * the flag effective everywhere (see ReducedMotionHandler for OS-path authority).
 *
 * @param {Object} conditions - Conditions object from gsap.matchMedia context
 * @returns {string} Profile key: 'reduced' | 'base' | 'sm' | 'md' | 'lg' | 'xl'
 */
function getActiveMotionProfileKey(conditions = {}) {
  if (ACCESSIBILITY_SETTINGS.testReducedMotion === true) return "reduced";
  if (conditions.reduceMotion) return "reduced";
  return getActiveBreakpoint(conditions);
}

/**
 * Resolve the motion profile for a section at the current conditions.
 *
 * Merges the global MOTION_PROFILES entry for the active breakpoint with any
 * section-specific overrides from SECTION_OVERRIDES. The merge is shallow —
 * top-level channels (timeline, trigger, animation) in the override replace
 * their counterparts in the base profile.
 *
 * @param {string} sectionKey - Section identifier (e.g. 'hero', 'card')
 * @param {Object} conditions  - Conditions object from gsap.matchMedia context
 * @returns {{ timeline: Object, trigger: Object, animation?: Object }} Resolved profile
 */
export function resolveSectionMotionProfile(sectionKey, conditions = {}) {
  const key = getActiveMotionProfileKey(conditions);
  const baseProfile = MOTION_PROFILES[key] ?? MOTION_PROFILES.base;

  // Dev live-override: `?cardVariant=<variant>` forces a card variant on without
  // editing this file or rebuilding — the fast loop for tuning card motion.
  // `?cardVariant=off` (or static/none) forces the static baseline. Card-only so
  // other sections resolving through this chokepoint are untouched.
  if (sectionKey === "card") {
    const forced = getCardVariantOverride();
    if (forced) {
      const off = forced === "off" || forced === "static" || forced === "none";
      return {
        timeline: { enabled: !off },
        trigger: { enabled: !off },
        animation: { variant: off ? "static" : forced },
      };
    }
  }

  const override = SECTION_OVERRIDES[sectionKey]?.[key];
  if (!override) return baseProfile;
  return { ...baseProfile, ...override };
}

/**
 * Read the `?cardVariant=` dev override from the URL, if present.
 * Returns the raw variant string (e.g. 'clip', 'throw', 'off') or null.
 * SSR/build-safe: returns null when there is no window.
 */
function getCardVariantOverride() {
  if (typeof window === "undefined" || !window.location) return null;
  const v = new URLSearchParams(window.location.search).get("cardVariant");
  return v ? v.trim() : null;
}
