# REALUX V25 — Drawn ribbon and Skiper motion refinement

Base: REALUX V24 Skiper UI modular Vercel project. No framework migration or additional runtime packages.

## Changes
- The unfilled Dolphin guide path is no longer created for the business journey. SVG geometry is not painted until the scroll marker reaches it. Dolphin remains available for the separate ribbon menu only.
- The body of each drawn Wisteria segment is a dashed SVG stroke; a short filled taper follows the sampled arc-length centreline at the active end. Its width varies from full body width to zero. Completed segments have no moving taper. The active shape is recomputed only on progress changes; geometry is cached on resize/layout changes. Existing Bezier loops are retained.
- Category contours are invisible before arrival. The local strip is progressively clipped, then unfolds to its target icon. Each stop remains anchored to its own card. Backward scrolling reverses the same state. Reduced motion shows static icons and labels without the decorative ribbon.
- Skiper31-inspired CharacterV1 label motion is centre-relative X translation and rotateX, without the prior left-to-right clip that hid the letter motion. The backing assembles separately. The actual six SVG wordmark paths use a CharacterV2-inspired one-time intro with offset and scale; no replacement font or altered logo geometry. Ordinary text is unaffected.
- Skiper26-inspired theme switch retains the native View Transition rectangle: bottom-up for dark, top-down for light. Theme state, button semantics and persistence logic are retained; moon/sun glyph now reflects current state. Unsupported browsers and reduced-motion users get instant theme changes.
- No modifications to card layout, calculators, carousel algorithms, viewer or navigation functions. Existing shared scroll invalidation and viewer animation freeze are reused.

## Changed implementation files
`src/components/ribbon.js`, `scroll-stroke.js`, `scroll-characters.js`, `hero.js`, `theme-transition.js`, `src/styles/journey.css`, `v24.css`, `v25.css`, `index.html`. Package metadata and build message updated; `tests/skiper-browser.py` updated. `SKIPER-INTEGRATION.md` is historical V24 documentation; this document supersedes its ribbon and wordmark behavior.

## Colours
Wisteria #BC96E6 only for the visible business ribbon and contours. Dolphin #655A7C no longer appears as a business-journey guide, but remains in the separate menu. Existing brand Lavender #A58CF4 and deep purple #433075, graphite base, text effect colours and ecosystem-only Copper rose #DCBFB6 are unchanged. No new colour tokens. Prior visual budgets are design targets, not measured screen percentages.

## Verification
- npm run check: passed syntax and relative module checks.
- npm run build: passed; static dist/ generated.
- node tests/calculations.mjs: 14 checks passed.
- python tests/skiper-browser.py: 390 x 844 and 1440 x 900, no guide paths, initially invisible segments and tips, reversible contour/banner state, completed taper removed, future contours hidden, no horizontal overflow, wordmark settled, theme switching, reduced motion, calculator sliders and no page errors.
- python tests/browser-smoke.py: six category nodes, seven route segments, independent card reverse/reveal behavior, closing text reveal and no page errors.
- Offline Chromium harness uses local images and existing fallback illustrations; remote images are intentionally blocked. No physical Android GPU, FPS measurements, live deployment or real-origin persistence tests were performed. New theme transition direction is a design choice; the supplied Skiper26 excerpt remains incomplete, so this is an adaptation rather than a verbatim import. Skiper31 and Skiper19 are adapted to the existing vanilla JS motion architecture, not installed as React components.

## Deploy
Upload the complete extracted ZIP contents to a repository. Vercel settings are included: build `npm run build`, output `dist`, Node 22.x, framework Other. No keys required.

## Attribution
Adapted from Skiper UI (Skiper19, Skiper26 and Skiper31), Gurvinder Singh (@gurvinder-singh02), https://skiper-ui.com/ and https://gxuri.me. Existing visible footer attribution retained. No Pro licence assumed.
