# REALUX preservation inventory

Authority: latest master directive. Current root is a rejected simplified frontend; V28 is the protected component reference, not authorization to restore its entire design.

| Component | Classification | Current root | Reference / intended treatment |
|---|---|---|---|
| Two-row slider, swipe inertia, directional persistence, pause | PROTECTED | Missing | V28 carousel.js + core/motion.js; preserve shared phase, opposite row signs, drag threshold, focus/modal/page-visibility pause |
| Ecosystem connection rays | PROTECTED | Missing | V28 hero.js and waveField SVG; keep visible, copper rose only |
| Product and professional listing cards | PROTECTED | Missing; category preview is not equivalent | V28 business-content.js, businesses.js, cards.css; preserve both families and detail interaction |
| Free-weaving short scroll trail | PROTECTED | Missing | V28 ribbon.js and scroll-stroke.js; preserve path independence, progressive/receding trail, reverse scroll |
| REALUX wordmark | PROTECTED | Replaced with text and asterisk | Preserve V28 word-art SVG lettering; no rotating upper/lower X marks |
| Calculator formulas | PROTECTED | Simplified inline calculations | V28 calculations.js is canonical; preserve presets, results and graphical breakdowns |
| Search, category navigation, detail viewer, theme switch | PROTECTED | Search/viewer/theme missing | V28 hero.js, viewer.js, theme-transition.js, ribbon-menu.js; inventory filters before integration |
| Calculator presentation | REFINE | Simplified sliders | Retain V28 functional console, improve readability and responsive spacing |
| Hero, platform description, footer | REDESIGN | Generic stock-led presentation | Original assets, brand palette, deliberate type; preserve search/navigation contracts |
| Capabilities collage, envelope, two-choice journey | PROPOSE | Missing | Review composition after annotated PDF is supplied; exactly membership and browsing journeys |
| Cross-component DOM and section order | PROPOSE | Different from V28 | Explicit approval required before protected components are reintegrated structurally |

## Regression risks
- Carousel assumes DOM IDs, first listing order, viewer events and shared motion freeze state.
- Removing upper/lower mark elements may break ray/geometry calculations; remove visible marks without deleting required anchors until verified.
- Scroll path depends on document geometry; generated images must reserve dimensions and trigger measured updates.
- Root CommonJS package differs from V28 ESM package; preserve module boundaries.
- CSS layers in V28 can override card and theme rules; avoid indiscriminate stylesheet merging.
- Remote stock loading exists in carousel.js and business-content.js; replace asset sources without changing behavior.
- Current six tests do not cover the missing protected components and cannot establish preservation.

No protected source modified during Phase A. Source-level presence is not runtime validation.
