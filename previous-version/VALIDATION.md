# V26 current release

See [V26-CHANGES.md](V26-CHANGES.md) for the current implementation and test scope. The information below describes earlier releases and is retained for history.

# V25 update

See [V25-CHANGES.md](V25-CHANGES.md) for current behavior and verified results. The business ribbon has no visible unfilled guide; existing color budgets are historical targets, not measured pixel coverage.

# V21 validation — business journey refinement

## Reference reviewed
5.399-second uploaded screen recording; sampled at 5 fps. The visible project panels enter from alternating horizontal edges, expand to full width and leave through natural scrolling. V21 interprets this as a side-origin aperture with small translation, not overlapping sticky stacks. No scroll snap is added.

## Implementation
- `src/components/card-reveal.js`: viewport-driven crop and short horizontal translation. Cached flow geometry, reversible progress, keyboard focus escape, reduced-motion state. No blur or forced scroll.
- `src/components/ribbon.js`: revised asymmetric curves with clearance around intro copy, widened stroke, cached SVG arc-length-to-height tables, matched starting contour orientation and phase-aware fill. Stop anchors remain independent of card motion.
- `src/components/text-reveal.js`: native JavaScript adaptation of supplied ScrollReveal's staggered word timing, back easing, and highlight envelope. The application is not React; GSAP installation failed due to blocked npm DNS. Scale range .84–1 instead of .35–1, 8px lift instead of 60px, no blur or block rotation for legibility and paint cost. Colour transitions retain effect-only brand tokens. It uses the existing shared motion coordinator, not GSAP ScrollTrigger. Applied to journey and closing headings.
- `src/styles/v21.css`: new component styles; keeps 2x2 listings, separate cards and Bounce Cards-style interaction.
- `src/main.js`, `index.html`, package metadata: imports/version changes.

## Checks actually run
- `npm run check`: passed.
- `npm run build`: passed.
- Headless Chromium smoke test with local CSS and module sources injected using Blob URLs: 390x844 and 1440x900, six nodes, seven ribbon segments, two-column listings, forward/reverse card progress and final heading reveal. No JS page errors reported. Normal browser navigation to local preview and intercepted test domain was blocked by administrator policy; the offline harness does not exercise real production navigation or external photography. Local webp assets were embedded for test only.
- Reproduce the offline harness using Python Playwright and Chromium (`python tests/browser-smoke.py`, executable path `/usr/bin/chromium`); no test runtime required for Vercel build.

## Still unverified
Real Android frame rate, GPU/compositor cost, touch swipe performance, real deployment and remote stock image loading. No measured FPS improvement claimed. Visual fidelity to the reference is an interpretation, not a frame-exact recreation. No official React Bits component installation is claimed.

## V22 test results
- Production build, JS syntax and import resolution passed.
- 14 numerical/validation assertions passed, including zero-interest EMI, loan payoff, area conversions, stamp duty, loan budget, rent/buy cashflow and invalid inputs.
- Offline Chromium test passed: six tools, editing inputs, invalid entry, reset, light/dark theme, layout overflow checks at 390, 768 and 1440 CSS pixels; no captured page errors.
- Existing V21 features preserved at source level; the tools addition was tested with all existing modules loaded, not a complete re-test of every V21 interaction.
- Browser preview used an offline blob-module harness because normal URL navigation is blocked. Real Vercel deployment, physical Android responsiveness, production network behavior and measured frame rates are not verified. The official Magic Bento React component was not installed; native interaction adaptation used instead (npm registry inaccessible).

## V23 validation (homepage tools only)
- `npm run check`, `npm run build` and all 14 existing numerical tests passed.
- Offline headless Chromium: exactly two cards, four native range controls, no tool selection or numeric-entry workspace. Verified live EMI and area results, updated SVG geometry, keyboard Home/End bounds, no horizontal overflow at 320/390/768/1440 CSS pixels, theme switching and no uncaught JS errors.
- Existing browser smoke test: six ribbon nodes, seven ribbon segments, forward/reverse card reveals and final text reveal passed at 390/1440 pixels.
- Original V22 Magic Bento is a native adaptation; the V23 refinement retains the local spotlight and brief opacity entrance but avoids translating cards containing live controls. No added dependencies.
- Offline browser harness inlines CSS/modules and blocks remote images. No physical Android touch/FPS test, live Vercel deployment, or production HTTP verification performed. The future Tools page is intentionally not added.
