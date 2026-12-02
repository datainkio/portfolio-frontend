---
description: "Impact animations module — builds the one-time intro (header fade-up, frame fade, staggered item rise) from the fade and stagger-reveal atoms."
status: stable
tags:
  - choreography
links:
  - "[[AbstractSectionAnimations|AbstractSectionAnimations]]"
  - "[[system/gsap|system/gsap]]"
  - "[[fade|fade]]"
  - "[[stagger-reveal|stagger-reveal]]"
  - "[[timelines|timelines]]"
---

# ImpactAnimations

Elements are selected through `IMPACT_SELECTORS.elementAttribute` (`data-impact-el`): `header`, `frame`, `item`.

- **Landing:** an empty timeline; building it sets the pre-intro hidden state (`autoAlpha: 0`, `y: motion.distance("md")`) on the header and items.
- **Intro:** `staggerReveal(header)`, then `fadeIn(frame)`, with `staggerReveal(items)` starting alongside the frame. Durations, eases and stagger are the atoms' defaults (`motion.duration("base")`, `motion.ease("enter")`, `motion.stagger("base")`).
- **Idle:** empty. **Outro:** none (`null`).

Reduced motion (and repeat visits in a session): the profile disables the timeline, and `AbstractSection._applyPostIntroState` jumps the intro to `progress(1)`, so the content is never left hidden. No replacement tween.
