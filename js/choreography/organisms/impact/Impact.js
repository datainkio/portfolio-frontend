import AbstractSection from "../../system/AbstractSection.js";
import { SELECTORS } from "../../config/index/index.js";
import ImpactAnimations from "./ImpactAnimations.js";
import ImpactTriggers from "./ImpactTriggers.js";

export default class Impact extends AbstractSection {
  // gelManager is passed to every registry entry by AnimationDirector; Impact
  // has no gel composition, so it is accepted and ignored.
  constructor({ bus = null, reducedMotionHandler } = {}) {
    const view = document.getElementById(SELECTORS.impact);
    const animations = new ImpactAnimations(view);
    const triggers = new ImpactTriggers(view);

    super({
      view,
      animations,
      triggers,
      sectionKey: "impact",
      bus,
      reducedMotionHandler,
    });
  }
}
