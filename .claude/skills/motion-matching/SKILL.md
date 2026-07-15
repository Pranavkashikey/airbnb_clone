---
name: motion-matching
description: Use when implementing or reviewing hover, scroll, or overlay transitions so they match Airbnb-style motion conventions (short duration, ease-out, subtle scale, no bounce).
---

# Motion Matching

Airbnb's production UI uses restrained, fast motion. When adding or
reviewing any transition in this project, follow these defaults unless a
component's own comment says otherwise:

- **Duration:** 200–350ms. Nothing under 150ms (feels like a glitch),
  nothing over 400ms (feels laggy).
- **Easing:** `ease` or a gentle overshoot cubic-bezier
  (`cubic-bezier(0.2, 0.8, 0.2, 1)`) for modals rising in. Never a bouncy
  spring for standard UI chrome.
- **Hover:** image tiles scale to ~1.04, never more — large scale reads as
  cheap. Buttons get a background/shadow change, not a scale change.
- **Overlays:** fade the scrim in (`opacity 0 -> 1`), and let the modal
  content rise + fade (`translateY(12px) -> 0`, `opacity 0 -> 1`)
  simultaneously, not sequentially.
- **Lightbox image swap:** crossfade only; do not slide/translate images,
  since that reads as a carousel rather than a viewer.
- **Always respect `prefers-reduced-motion: reduce`** by collapsing
  animation/transition durations globally (see `app/globals.css`).

When implementing a new interactive element, name the keyframe/utility
class after the effect (`overlay-anim`, `modal-anim`, `lightbox-img`,
`heart-pulse`) so intent stays legible in the CSS file.
