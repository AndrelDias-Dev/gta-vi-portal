# LITORÉA — Home Motion System

This implementation follows `../Projeto GTA VI/PRODUCT/MOTION-STORYBOARD.md`,
`../Projeto GTA VI/BRAND DESIGN/LITOREA-BRAND-DIRECTION.md` and the creative
research in `../Projeto GTA VI/RESEARCH/RESEARCH-CREATIVE.md`.

## Motion roles

- **Arrival:** the Hero frame, title, supporting copy and controls settle in a
  staggered sequence, then reach a stable resting state.
- **Reveal:** native view timelines reveal editorial, spatial and atmospheric
  content at different rates; unsupported browsers show the final state.
- **Depth:** Hero remains sticky briefly before Leonida Now arrives, and Explore
  remains sticky briefly before Case File covers it on wide screens. Mobile and
  reduced-motion users keep normal document flow.
- **Ambient:** a few selected scenes use a very small whole-frame camera drift
  and a low-opacity light layer. Individual hair, clothing, faces and bodies
  are not animated because the current artwork is not separated into layers.
- **Feedback:** links and controls retain keyboard focus and immediate access.
  The complete image cards in Hero, Leonida Now and Explore are single links;
  their image zoom happens inside a fixed container.

CSS owns transforms, opacity and native anchor scrolling. The small
`AmbientMotionController` owns only the pause preference and visibility gate.
It suspends ambient loops outside the viewport, when the tab is hidden, below
desktop width, with reduced motion, or when paused. The preference is stored
locally when storage is available. No animation is required to access content.

The Case File light turns on when the section enters the viewport. The cord
remains an optional on/off control; editorial copy and its destination are
available in either state.

## Review and limits

Check 320, 390, 768, 1024, 1440 and 1920 px; keyboard focus; anchor history;
console; reduced motion; pause persistence; and image loading during scroll.
The current static artwork cannot support independent character or background
parallax without painted layers. Do not cut subjects out automatically or warp
their anatomy to simulate breathing.

Awwwards, Lusion and Codrops could not be reached from this environment when
this refinement was built. Their live behavior was not used as a source of
claims; the previously documented project research supplied the principles.
