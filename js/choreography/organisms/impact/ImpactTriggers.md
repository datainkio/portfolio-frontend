---
description: "Impact triggers module — supplies IMPACT_TRIGGER to AbstractSectionTriggers; the intro plays once when the section enters the viewport, with no pin and no scrub."
status: stable
tags:
  - choreography
links:
  - "[[AbstractSectionTriggers|AbstractSectionTriggers]]"
  - "[[config/index|config/index]]"
---

# ImpactTriggers

`IMPACT_TRIGGER` extends `SCROLL_DEFAULTS`; `id = SELECTORS.impact`, `start: "top 80%"`, `once: true`, `pin: false`, `scrub: false`. With scrub off, `AbstractSection._onEnter` calls `playIntro()` and owns the reveal; the intro timeline is not handed to the ScrollTrigger.
