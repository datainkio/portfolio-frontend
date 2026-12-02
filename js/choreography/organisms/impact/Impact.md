---
description: "Impact section controller — lifecycle and bus coordination for the homepage statistics section; plays a one-time staggered fade-up intro on entering the viewport."
status: stable
tags:
  - impact
  - choreography
links:
  - "[[AbstractSection|AbstractSection]]"
  - "[[config/index|config/index]]"
  - "[[ImpactAnimations|ImpactAnimations]]"
  - "[[ImpactTriggers|ImpactTriggers]]"
---

# Impact

Controller for `#impact` (`SELECTORS.impact`, template `views/organisms/section/impact.njk`), sectionKey `impact`. It adds no behavior beyond `AbstractSection`: no variants, no overrides. `gelManager` is passed by `AnimationDirector` to every registry entry and is ignored here. If the section is not in the DOM (no statistics), the controller is disabled.

Reduced motion: the `reduced` profile in `config/ix/profiles.js` already disables the timeline and trigger channels, so no `SECTION_OVERRIDES` entry is needed; `AbstractSection` jumps the intro to its end state.
