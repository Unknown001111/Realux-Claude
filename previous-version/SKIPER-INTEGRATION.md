# V26 current release

See [V26-CHANGES.md](V26-CHANGES.md) for the current implementation and test scope. The information below describes earlier releases and is retained for history.

# REALUX V24 — Skiper UI integrations

Base: REALUX V23 Quick Tools. The project remains a dependency-free modular JavaScript/CSS static site. The supplied React/TypeScript demos were adapted, not installed verbatim. Their demo controls, example text and unrelated assets were intentionally omitted.

| Reference | Integration | Files |
|---|---|---|
| Skiper26 theme toggle | Bottom-up rectangular View Transition, 480 ms, no blur, persistent existing theme setting, keyboard button and reduced-motion fallback | `src/components/theme-transition.js`, `src/styles/v24.css`, `src/components/hero.js` |
| Skiper19 scroll stroke | Custom looped Bézier geometry fitted to each business stop; actual SVG path length and cached monotone scroll mapping through loops; reversible Dolphin/Wisteria fill | `src/components/scroll-stroke.js`, `src/components/ribbon.js` |
| Skiper31 CharacterV1 | Center-relative translation and X rotation as each business banner assembles; capped displacement and rotation; stable wordmark and existing main text reveal retained | `src/components/scroll-characters.js`, `src/components/ribbon.js`, `src/styles/v24.css` |

The shared motion coordinator remains in charge of scroll effects, including viewer freezes. No second smooth-scroll library or forced snapping has been introduced. The existing category contour morphs are retained. The theme-toggle excerpt ended mid-function; its missing helpers were not available, so the native rectangular variant was implemented from the supplied default and visible View Transition behavior. The source's alternate GIF masks and demo controls are not included.

## Attribution
Scroll stroke and scroll character effects adapted from **Skiper UI**, by Gurvinder Singh (@gurvinder-singh02), https://skiper-ui.com/ (source credits also list https://gxuri.me). The supplied source notes Skiper19 was inspired by https://comgio.ai/. Attribution is retained here and in source comments; the theme effect is also credited to Skiper UI. No Skiper UI Pro license is assumed.

## Validation
- `npm run check`: passed syntax and module references.
- `npm run build`: passed; output `dist/`.
- `node tests/calculations.mjs`: 14 checks passed.
- `python tests/browser-smoke.py`: six nodes, seven ribbon segments; card reveal reverse, 390/1440px, closing text reveal, no page errors.
- `python tests/skiper-browser.py`: forward/reverse contour and character states at 390/1440px; settled banner; no horizontal page overflow; theme toggle and reduced-motion state; four inline calculator sliders retained; no page errors. Uses built assets via the offline Blob harness. Remote images are blocked; local assets and existing fallback art remain available. Local HTTP/HTTPS navigation was blocked by environment policy. Live Vercel deployment, storage persistence across real navigation, actual Android GPU performance and frame-time profiling are not verified.

Run `npm run build` before the Skiper browser test. Python tests require Playwright and Chromium. Deploy using the included Vercel settings (build: `npm run build`, output: `dist`). No keys or runtime package dependencies needed.
