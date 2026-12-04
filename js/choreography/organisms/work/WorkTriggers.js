import AbstractSectionTriggers from "../../system/AbstractSectionTriggers.js";
import { ScrollTrigger } from "/assets/js/choreography/system/gsap.js";
import { SCROLL_DEFAULTS } from "../../config/ix/scrolltriggers.js";
import { SELECTORS } from "../../config/index/index.js";

const WORK_EL_ATTR = "data-projects-el";

// State hook set on the Work header once the first project has reached the top
// of the viewport. work.njk decides what it means per breakpoint: below lg,
// where a card fills the screen, it hides the header.
const HEADER_COVERED_ATTR = "data-covered";

/**
 * Work Trigger Defaults
 */
export const WORK_TRIGGER = {
  ...SCROLL_DEFAULTS,
  id: SELECTORS.work,
};

/**
 * Work Industry Header Pin Defaults
 *
 * Controls stacked pinning for industry headers beneath the pinned Work header.
 */
export const WORK_INDUSTRY_HEADER_PIN = {
  ...SCROLL_DEFAULTS,
  id: `${SELECTORS.work}-industry-header-pin`,
  // pin: true,
  // pinSpacing: true,
  // Extra space beneath the pinned Work header.
  // offsetPx: 24,
};

/**
 * @deprecated Use WORK_TRIGGER instead.
 *
 * TODO: Remove PROJECTS_TRIGGER once all references are updated to WORK_TRIGGER.
 Issue URL: https://github.com/datainkio/portfolio-frontend/issues/149
 */
export const PROJECTS_TRIGGER = WORK_TRIGGER;

export default class WorkTriggers extends AbstractSectionTriggers {
  constructor(view) {
    super(view);
    this._revealTrigger = null;
    this._hideTrigger = null;
    this._headerPin = null;
    this._header = null;
  }

  _getTriggerDefaults() {
    return WORK_TRIGGER;
  }

  bind(callbacks = {}) {
    super.bind(callbacks);
    this._bindHeaderPin();
  }

  /**
   * Pin the Work header at the top of the viewport from the section's top
   * reaching the viewport top until the first project reaches the viewport
   * top, then mark it covered (HEADER_COVERED_ATTR). Scrolling back above the
   * first project removes the mark.
   *
   * The mark is only a state hook; the template's classes act on it. Below lg
   * a card fills the screen and the header sits behind the cards, so without
   * hiding it there it shows again through the vertical gaps between them.
   * From lg up the cards don't cover it and it stays visible. Keeping the
   * breakpoint in CSS means a resize needs no rebind here. With no project in
   * the list, the pin runs to the section's bottom and the header is never
   * marked.
   *
   * pinSpacing is off so the header keeps its own place in the flow and the
   * project cards scroll over it; their triggers measure the same layout with
   * or without the pin.
   *
   * The end is a position string, not a measured distance, so ScrollTrigger
   * recomputes it on every refresh (resize, late images, card pin spacers).
   */
  _bindHeaderPin() {
    this._killHeaderPin();

    const header = this.view?.querySelector(`[${WORK_EL_ATTR}="header"]`);
    if (!header || !this.view) return;

    const firstProject = this.view.querySelector(`[${WORK_EL_ATTR}="project"]`);

    // Past the end of the pin the first card has covered the header.
    const syncCovered = (self) =>
      header.toggleAttribute(
        HEADER_COVERED_ATTR,
        Boolean(firstProject) && self.progress >= 1,
      );

    this._header = header;
    this._headerPin = ScrollTrigger.create({
      id: "work-header-pin",
      trigger: this.view,
      start: "top top",
      endTrigger: firstProject ?? this.view,
      end: firstProject ? "top top" : "bottom bottom",
      pin: header,
      pinSpacing: false,
      markers: false,
      onLeave: syncCovered,
      onEnterBack: syncCovered,
      onRefresh: syncCovered,
    });
  }

  _killHeaderPin() {
    this._headerPin?.kill();
    this._headerPin = null;
    this._header?.removeAttribute(HEADER_COVERED_ATTR);
    this._header = null;
  }

  kill() {
    this._killHeaderPin();
    super.kill();
  }
}
