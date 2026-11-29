# LITORÉA — Agent Instructions

## 1. Project Identity

LITORÉA is an independent, premium, immersive editorial portal focused on the universe of Grand Theft Auto VI.

This is not intended to be:
- a conventional gaming blog;
- a generic gaming template;
- a traditional wiki;
- a Rockstar Games website clone;
- a collection of decorative GTA-inspired effects.

The experience must combine:

**IMMERSION + ORIGINALITY + USABILITY**

The interface should feel cinematic, alive and exploratory while remaining clear, fast, accessible and useful.

Core principle:

> The interface should be quiet; the universe should be expressive.

The user should be able to arrive looking for one piece of information and naturally discover an interconnected universe.

---

## 2. Repository Structure

The Next.js application is located in:

`litorea/`

Project specifications and references are located in:

`../Projeto GTA VI/`

Important directories include:

`../Projeto GTA VI/PRODUCT/`
`../Projeto GTA VI/ARCHITETURE/`
`../Projeto GTA VI/BRAND DESIGN/`
`../Projeto GTA VI/MOCKUPS/`
`../Projeto GTA VI/RESEARCH/`

Do not assume requirements when they are already documented.

Before making substantial product, architecture, design or motion decisions, inspect the relevant project documents.

---

## 3. Sources of Truth

For product decisions, consult:

`../Projeto GTA VI/PRODUCT/PRODUCT-DEFINITION.md`
`../Projeto GTA VI/PRODUCT/V1-SCOPE.md`
`../Projeto GTA VI/PRODUCT/SITEMAP.md`
`../Projeto GTA VI/PRODUCT/CONTENT-SYSTEM.md`

For technical architecture:

`../Projeto GTA VI/ARCHITETURE/ARCHITECTURE.md`

For visual identity:

`../Projeto GTA VI/BRAND DESIGN/LITOREA-BRAND-DIRECTION.md`

For motion:

`../Projeto GTA VI/PRODUCT/MOTION-STORYBOARD.md`

For approved visual compositions:

`../Projeto GTA VI/MOCKUPS/`

For deeper background only when necessary:

`../Projeto GTA VI/RESEARCH/`

Do not override documented decisions with generic conventions unless there is a concrete technical reason.

If documents conflict, identify the conflict instead of silently choosing a new direction.

---

## 4. Approved Home Structure

The Home experience is currently composed of:

1. Hero
2. Agora em Leonida
3. Explore o Universo
4. Case File / O Mistério do Farol
5. Personagens em Foco
6. Territórios de Leonida
7. Missões e Histórias
8. Footer

Do not add new major Home sections unless explicitly requested.

Do not restore discarded concepts to the Home without explicit instruction.

---

## 5. Visual Direction

The established LITORÉA direction is:

- tropical;
- modern;
- cinematic;
- editorial;
- premium;
- expressive but controlled;
- atmospheric rather than visually noisy.

The visual world may use controlled combinations of:

- coral;
- pink;
- violet;
- orange/peach sunset tones;
- blue;
- dark neutral/plum backgrounds.

Photography, illustration, cartography and atmosphere should carry much of the visual personality.

UI chrome should remain comparatively restrained.

Avoid generic AI-generated website aesthetics.

In particular, avoid:

- generic gaming dashboards;
- excessive glassmorphism;
- arbitrary gradients;
- permanent neon glow;
- excessive rounded cards;
- identical card grids across sections;
- decorative HUD elements without purpose;
- decorative arrows in buttons;
- decorative lines/underlines beneath headings;
- excessive badges;
- excessive floating UI;
- animation on every element;
- repeating the same visual asset or composition across multiple sections.

Each major section should have its own visual or interaction signature while remaining part of the same design system.

---

## 6. Approved Mockups

Approved mockups in:

`../Projeto GTA VI/MOCKUPS/HOME/`

are visual references for implementation.

Treat them as intentional art direction, not loose inspiration.

When implementing a section:

1. inspect its approved mockup;
2. identify composition, hierarchy, typography, spacing, image treatment and visual rhythm;
3. reproduce the intended experience responsively;
4. adapt intelligently where browser behavior or smaller screens require it.

Do not blindly convert a screenshot into fixed-position HTML.

Preserve the design intent while building a responsive, semantic implementation.

Do not invent a completely different composition when an approved mockup exists.

---

## 7. Typography Consistency

Typography must remain consistent across the experience.

Do not introduce unrelated display fonts or radically different typographic styles section by section.

Section headings may use the established strong/condensed/italic display language where appropriate.

The Hero uses strong geometric typography.

Typography should feel like one authored visual system.

Do not add decorative heading underlines unless explicitly present for a functional reason.

---

## 8. Motion Philosophy

Motion is part of the experience architecture, not decoration.

Motion should primarily communicate:

- reveal;
- orientation;
- depth;
- connection;
- hierarchy;
- atmosphere;
- narrative progression.

General rule:

> Movement should have a reason.

Avoid continuous movement simply to make the site feel animated.

Prefer a strong arrival followed by a calmer resting state.

The scroll should feel like movement between scenes of the same universe.

Not every section should be pinned.

Not every element should animate on entry.

Simple interactions should prefer CSS and native browser APIs when sufficient.

Use GSAP/ScrollTrigger only where sequencing, pinning or advanced scroll choreography justifies it.

Do not introduce Three.js, React Three Fiber, Lenis, Motion, Rive, WebGPU or similar dependencies unless the task explicitly requires them and their value is justified.

---

## 9. Reduced Motion

`prefers-reduced-motion` is a product requirement, not an optional polish step.

When reduced motion is enabled:

- remove parallax;
- avoid long pinned storytelling;
- remove camera-like continuous movement;
- replace complex transitions with simple fades, cuts or static states;
- preserve all information and functionality.

Motion must never be required to understand content.

---

## 10. Technical Foundation

Current application foundation:

- Next.js;
- App Router;
- React;
- TypeScript;
- Tailwind CSS.

Prefer Server Components by default.

Use Client Components only when browser APIs, state or interaction actually require them.

Keep client boundaries small.

Do not add `"use client"` to large page trees without a concrete reason.

Prefer semantic HTML.

Prefer progressive enhancement.

Keep editorial content accessible even when JavaScript-heavy enhancements are unavailable.

---

## 11. Component Architecture

Keep `page.tsx` primarily responsible for composing the page.

Reusable and section-specific components should live under appropriate component directories.

Prefer structures such as:

`src/components/layout/`
`src/components/home/`
`src/components/ui/`
`src/components/editorial/`
`src/components/motion/`
`src/components/media/`

Cross-cutting product behavior may live in feature modules such as:

`src/features/spoiler/`
`src/features/search/`
`src/features/provenance/`
`src/features/relations/`

Do not create abstractions merely to reduce line count.

Create abstractions when they represent a real reusable concept.

Use PascalCase for React component filenames and component names.

Maintain exact import casing.

---

## 12. V1 Scope Discipline

This project is currently building an Experience MVP.

V1 must prove that:

1. immersion can coexist with clear navigation;
2. connected knowledge is more explorable than isolated articles;
3. after finding an answer, users want to explore something else.

Do not prematurely implement:

- advanced 3D maps;
- full Leonida Constellation;
- heavy global WebGL;
- WebGPU;
- spatial audio;
- user accounts;
- payments;
- Premium subscriptions;
- community/UGC;
- full CMS infrastructure;
- complex backend infrastructure;
- synchronized progress tracking;
- advanced social systems.

These may belong to later phases.

Do not expand scope merely because implementation is technically possible.

---

## 13. Editorial Architecture

The experience supports two complementary navigation modes:

### Consultation

Users who know what they want should be able to reach it through:

- search;
- filters;
- direct URLs;
- indexes;
- clear navigation.

### Exploration

Users should also be able to discover connected content through:

- relationships;
- territories;
- discoveries;
- timelines;
- contextual links;
- future spatial or relational interfaces.

Immersive enhancement must never destroy the consultation path.

Important entities should remain accessible through stable URLs and textual navigation.

---

## 14. Spoilers and Provenance

Spoiler protection and provenance are structural product features.

Do not leak protected information through:

- headings;
- search snippets;
- metadata;
- previews;
- recommendations;
- image alt text;
- social metadata.

Where claims, discoveries, bugs, mysteries or evolving information require evidence, preserve source and provenance concepts defined in `CONTENT-SYSTEM.md`.

Do not present rumor, speculation and verified information with the same visual authority.

---

## 15. Performance

Immersion does not justify poor performance.

Protect:

- LCP;
- INP;
- CLS;
- mobile responsiveness;
- memory usage;
- initial JavaScript size.

Do not place heavy 3D, large videos or unnecessary animation libraries in the initial critical path.

Lazy-load expensive immersive modules when appropriate.

Use `next/image` or equivalent optimized image handling where appropriate.

Avoid layout shifts.

Prefer transform and opacity for animation where possible.

Do not preload large assets without a concrete reason.

---

## 16. Accessibility

Target WCAG 2.2 AA.

Requirements include:

- keyboard-accessible navigation;
- visible focus states;
- semantic landmarks;
- sufficient contrast;
- meaningful alt text;
- no interaction that depends exclusively on hover;
- touch-friendly controls;
- reduced-motion support;
- accessible alternatives for future maps, graphs or canvas experiences.

Visual sophistication must not reduce basic usability.

---

## 17. Responsive Design

Mobile is not a scaled-down desktop screenshot.

Preserve:

- hierarchy;
- content priority;
- atmosphere;
- readability;
- interaction clarity.

Simplify expensive or overly cinematic effects on smaller devices when necessary.

Do not force desktop compositions into mobile through extreme absolute positioning.

---

## 18. Legal and Asset Discipline

LITORÉA is an independent editorial project.

Do not make the interface appear to be an official Rockstar Games or Take-Two product.

Do not automatically introduce copyrighted Rockstar assets merely because they are available online.

Prefer:

- original project assets;
- properly licensed assets;
- authorial visualizations;
- authorized embeds;
- placeholders when rights are unresolved.

Do not assume attribution equals permission.

Do not download and rehost third-party videos when an official embed is appropriate.

Preserve the project's independent identity and disclaimer strategy.

Consult the legal research when a task introduces uncertainty around media, trademarks, user-generated content, scraping or monetization.

---

## 19. Dependency Discipline

Before installing a package, ask:

1. Can the platform or existing stack solve this adequately?
2. Does the package provide meaningful product value?
3. What does it add to client bundle size?
4. Does it duplicate an existing dependency?
5. Does it complicate accessibility or reduced motion?
6. Is it necessary for the current phase?

Do not install packages simply because they are popular.

Do not install several overlapping animation libraries by default.

---

## 20. Working Method

For implementation tasks:

1. inspect the relevant source documents;
2. inspect existing code before editing;
3. inspect the approved mockup when applicable;
4. identify the smallest coherent implementation scope;
5. implement without unrelated refactors;
6. verify responsiveness;
7. verify accessibility basics;
8. verify reduced-motion behavior when motion exists;
9. run available lint/type/build checks;
10. summarize what changed.

Do not silently modify unrelated sections.

Do not rewrite working architecture without a concrete reason.

Do not delete existing content or assets unless the task requires it.

---

## 21. Completion Report

At the end of a substantial implementation task, report:

- files created;
- files modified;
- dependencies added or removed;
- important architecture decisions;
- tests/checks performed;
- known limitations;
- anything requiring human visual review.

Be concise.

Do not claim visual fidelity without comparing against the provided reference.

---

## 22. Guiding Principle

When choosing between more effects and a stronger experience, choose the stronger experience.

When choosing between technical novelty and editorial clarity, preserve editorial clarity.

When choosing between generic convention and an intentional LITORÉA design decision, preserve the intentional design decision unless it causes a real usability, accessibility, legal or technical problem.

The goal is not to make a website that merely looks expensive.

The goal is to make LITORÉA feel like an authored digital place worth exploring.