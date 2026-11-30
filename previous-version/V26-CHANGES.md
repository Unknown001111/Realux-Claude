# REALUX V26 — reference motion correction

Changes against V25, not a site redesign.

- Recovered the original Skiper19 path from the supplied `Realux ui.txt`. Opening uses its first continuous set of cubic Bézier curves, rescaled to the available opening space. The rest of the original demo path is replaced with asymmetrical long curves between REALUX's actual business stops. No repeated tiny loops. Draw only a single Wisteria stroke per segment using actual SVG length and dash offset; no painted guide path, separate taper, or added paint loop. Progress is linear in arc length within each scroll interval; completed segments stay fully drawn. Active width grows from 76% to 100% of its final width. Existing local contour interpolation remains, so the category icon remains tied to its stop and reverses on scroll.
- Skiper31: use unnormalized character index relative to the center, linear scroll-driven translation and X rotation, with 50px displacement per index on desktop and 18px on mobile to control clipping. The existing six SVG letters use the CharacterV2 translation/scale idea on initial entry, with larger separation and no stagger. This is still a DOM port, not a Framer Motion install. Ordinary text retains the existing ScrollReveal implementation.
- Theme toggle: choose Skiper26's circle variant rather than the previously supplied default rectangular bottom-up setting, because the rectangular effect was rejected. The actual button center supplies the circle's origin; the radius is calculated to cover the farthest corner. Sun/moon graphics have a local transform transition. Native View Transitions and reduced-motion fallback are used. No change to the theme colors or storage key.
- Preserve the dual carousel, business layout, 2x2 listings, viewer, and inline tools. No new runtime dependencies. No changes to approved color tokens.

## Validation
`npm run check`, `npm run build`, `node tests/calculations.mjs` passed. Browser smoke tests for forward/reverse ribbon and banner state, settled wordmark, theme toggle, reduced motion, no horizontal overflow, four tool sliders and no runtime errors at 390px and 1440px passed in headless Chromium using the offline Blob harness. The tests verify state transitions, not artistic fidelity or real-device frame pacing. Real Android performance and live Vercel deployment are not measured. Some network images can use fallback artwork in the offline test.

## Attribution
Skiper UI, Gurvinder Singh (@gurvinder-singh02), https://skiper-ui.com/ — supplied Skiper19 geometry (inspired by comgio.ai), Skiper31 character-motion equations and Skiper26 variant concept. Adapted for REALUX. No paid license assumed.
