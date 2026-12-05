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
    this._headerCover = null;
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
   * Pin the Work header at the top of the viewport for the length of the
   * section, and mark it covered (HEADER_COVERED_ATTR) from the moment the
   * first project reaches the viewport top. Scrolling back above the first
   * project removes the mark.
   *
   * The pin is the same at every breakpoint. The mark is only a state hook;
   * the template's classes act on it. Below lg a card fills the screen and the
   * header sits behind the cards, so without hiding it there it shows again
   * through the vertical gaps between them. From lg up the cards don't cover
   * it, so it stays visible and pinned. Keeping the breakpoint in CSS means a
   * resize needs no rebind here. With no project in the list the header is
   * never marked.
   *
   * pinSpacing is off so the header keeps its own place in the flow and the
   * project cards scroll over it; their triggers measure the same layout with
   * or without the pin.
   *
   * Starts and ends are position strings, not measured distances, so
   * ScrollTrigger recomputes them on every refresh (resize, late images, card
   * pin spacers).
   */
  _bindHeaderPin() {
    this._killHeaderPin();

    const header = this.view?.querySelector(`[${WORK_EL_ATTR}="header"]`);
    if (!header || !this.view) return;

    this._header = header;
    this._headerPin = ScrollTrigger.create({
      id: "work-header-pin",
      trigger: this.view,
      start: "top top",
      endTrigger: this.view,
      end: "bottom bottom",
      pin: header,
      pinSpacing: false,
      markers: false,
    });

    const firstProject = this.view.querySelector(`[${WORK_EL_ATTR}="project"]`);
    if (!firstProject) return;

    // Runs from the first project reaching the top to the end of the page, so
    // the mark stays on for the rest of the section and after it. The state is
    // read from the scroll position, not self.isActive: after a refresh that
    // moves the start (the layout settling on load, below lg), isActive still
    // holds the pre-refresh answer and marked the header covered at the top
    // of the page.
    const syncCovered = (self) =>
      header.toggleAttribute(HEADER_COVERED_ATTR, self.scroll() >= self.start);

    this._headerCover = ScrollTrigger.create({
      id: "work-header-cover",
      trigger: firstProject,
      start: "top top",
      end: "max",
      onToggle: syncCovered,
      onRefresh: syncCovered,
    });
  }

  _killHeaderPin() {
    this._headerPin?.kill();
    this._headerPin = null;
    this._headerCover?.kill();
    this._headerCover = null;
    this._header?.removeAttribute(HEADER_COVERED_ATTR);
    this._header = null;
  }

  kill() {
    this._killHeaderPin();
    super.kill();
  }
}
