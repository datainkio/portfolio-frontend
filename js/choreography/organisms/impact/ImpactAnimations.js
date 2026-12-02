import AbstractSectionAnimations from "../../system/AbstractSectionAnimations.js";
import { gsap } from "/assets/js/choreography/system/gsap.js";
import { TIMELINE_IDS } from "../../config/contracts/timelines/timelines.js";
import { IMPACT_SELECTORS } from "../../config/contracts/selectors/selectors.js";
import { motion } from "../../config/ix/motion.js";
import { fadeIn } from "../../atoms/fade/fade.js";
import { staggerReveal } from "../../atoms/stagger-reveal/stagger-reveal.js";

const selectImpactEl = (view, name) =>
  view?.querySelector(
    `[${IMPACT_SELECTORS.elementAttribute}="${name}"]`,
  ) ?? null;

const selectImpactEls = (view, name) =>
  Array.from(
    view?.querySelectorAll(
      `[${IMPACT_SELECTORS.elementAttribute}="${name}"]`,
    ) ?? [],
  );

export default class ImpactAnimations extends AbstractSectionAnimations {
  constructor(view) {
    super(view);
    this._buildTimeline();
  }

  // Pre-intro state: header and items hidden and offset. The intro tweens run
  // to the visible end state; with the timeline disabled (reduced motion or a
  // repeat visit) AbstractSection jumps the intro to progress(1), so the
  // content is never left hidden. The frame is hidden by the fadeIn atom.
  _buildLanding() {
    gsap.set(
      [
        selectImpactEl(this.view, "header"),
        ...selectImpactEls(this.view, "item"),
      ].filter(Boolean),
      { autoAlpha: 0, y: motion.distance("md") },
    );
    return gsap.timeline({ id: TIMELINE_IDS.landing });
  }

  // Header fades up, then the frame fades in and the items rise one after
  // another. Played once on entering the viewport (see ImpactTriggers).
  _buildIntro() {
    const header = selectImpactEl(this.view, "header");
    const frame = selectImpactEl(this.view, "frame");
    const items = selectImpactEls(this.view, "item");
    const intro = gsap.timeline({ id: TIMELINE_IDS.intro });

    if (header) intro.add(staggerReveal(header), 0);
    if (frame) intro.add(fadeIn(frame), ">");
    if (items.length) intro.add(staggerReveal(items), "<");
    return intro;
  }

  _buildIdle() {
    return gsap.timeline({ id: TIMELINE_IDS.idle });
  }

  _buildOutro() {
    return null;
  }
}
