import AbstractSectionTriggers from "../../system/AbstractSectionTriggers.js";
import { SCROLL_DEFAULTS } from "../../config/ix/scrolltriggers.js";
import { SELECTORS } from "../../config/index/index.js";

/**
 * Impact Trigger Defaults
 *
 * Plays the intro once as the section enters the viewport. No pin, no scrub:
 * the lifecycle (onEnter → playIntro) owns the reveal.
 */
export const IMPACT_TRIGGER = {
  ...SCROLL_DEFAULTS,
  id: SELECTORS.impact,
  start: "top 80%",
  pin: false,
  scrub: false,
  once: true,
};

export default class ImpactTriggers extends AbstractSectionTriggers {
  _getTriggerDefaults() {
    return IMPACT_TRIGGER;
  }
}
