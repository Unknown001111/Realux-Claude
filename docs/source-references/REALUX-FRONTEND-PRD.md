# REALUX — Frontend Redesign PRD
**Version:** V32 specification / 30 November 2026  
**Status:** Requirements baseline, not an implemented redesign  
**Primary audience:** Codex and frontend engineers  
**Scope:** Existing discovery/homepage frontend; preserve other product work

## 1. Product and success definition
REALUX is an ecosystem for real estate businesses: developers, construction companies, furniture suppliers, interior designers, materials suppliers and property/architecture-related businesses. It is not a conventional property marketplace. The frontend should communicate relationships, discovery and business growth, not just a catalog of properties.

Produce a deployable, modular improvement to the existing project with distinctive art direction, reference fidelity, responsive interaction quality and zero unauthorized functional regressions. A static mockup, single-file prototype, screenshot, visual-only rewrite, or design plan alone is not the product.

**Priority order:** P0 preservation and honest verification; P1 visual fidelity and original art direction; P2 enhancements. P0 gates cannot be waived by attractive screenshots or scores. The user controls scope changes and approval of protected components.

## 2. Source of truth and conflict resolution
1. Latest explicit user instructions and annotated references (including the instruction to remove only the two rotating X logos).
2. User-approved component designs and behavior. V28 is the reference for listing cards and the weave; V31 is the recovery starting point. Neither version is automatically authoritative on every aesthetic detail.
3. Supplied `BRAND-PALETTE (1).md` / `BRAND-PALETTE.md`.
4. Ten-page `reference .pdf`, annotated screenshots and slider/stroke sketch.
5. Existing README, recovery notes, source and regression tests.
6. Verified skill guidance, upstream libraries and agent judgment.

Resolve conflicts by documenting them, retaining the higher-ranked requirement and obtaining approval for any material departure. Do not assume a plugin's design defaults override the reference. Do not infer visual approval from a previous agent's self-reported work.

## 3. Existing technical baseline (verified archive inventory)
`REALUX-V31-Recovery-Vercel.zip` contains a Node 22.x, dependency-free static frontend using native ES modules. It has 98 archive entries including directories; source is not a single monolithic HTML app. V28 is separately available. V31's recovery notes report source/build checks and 14 calculator checks passed, but browser rendering was blocked. These historical claims must be re-tested, not treated as new test evidence. No production registration, membership checkout or backend is implemented in this archive.

| Existing path | Responsibility | Policy |
|---|---|---|
| `index.html` | Document shell, semantic page structure | Preserve entry; improve structure without inlining entire application |
| `src/main.js` | ES-module bootstrap | Retain coherent entry or approved compatible migration |
| `src/components/carousel.js` | Two-row shared-phase gallery, pointer and keyboard input, pause | Protected behavior and visual structure |
| `src/components/hero.js` | Connection rays / hero behavior | Rays protected; no rotating X logos |
| `src/components/ribbon.js`, `scroll-stroke.js`, `ribbon-menu.js` | Journey, weave, morph, navigation | Protected behavior, refinements allowed only within contract |
| `src/components/business-content.js`, `viewer.js`, `stack.js` | Niche content, card rendering, detail viewer | Preserve data and behavior; V28 card design reference |
| `src/styles/cards.css` | Product and professional card families | Protected; keep exact V28 baseline unless explicitly approved |
| `src/styles/` | Modular theme, hero, business, viewer, journey, tools | Refine component-owned rules; avoid override pileups |
| `src/data/` | Demo listings, sectors, morph shapes | Preserve sample data and category coverage; no fabricated production claims |
| `src/tools/` | Calculator config, numeric functions, visuals and controls | Protect logic; redesign presentation where approved |
| `assets/` | Generated and local images | Retain valid assets, improve intentionally |
| `scripts/`, `tests/`, `package.json`, `package-lock.json`, `vercel.json` | Build, validation, deployment | Keep reproducibility; update rather than bypass |

The actual source selected by the user may be newer than V31. Re-audit it before changes. This PRD does not authorize rolling back unrelated newer work. Historical baseline and working copy are separate.

## 4. Engineering architecture / no single-file replacement
**ARCH-01 (P0):** Work in the supplied repository. Start with a clean diff inspection and a recoverable checkpoint; preserve uncommitted user work and retain V28/V31 reference archives outside the worktree. Create an isolated branch/worktree (e.g. `redesign/v32`) if Git is available. If not, create a complete timestamped backup and work on a separate copy. No destructive reset, force push, bulk removal or overwrite of live site.

**ARCH-02 (P0):** A root HTML entry is expected. Delivering a single HTML file containing application CSS, all JS, data and embedded assets instead of the modular repository is prohibited. An optional throwaway sandbox is allowed outside production and cannot be the final deliverable. Do not replace the repository with a generated template. Keep component, styling, data, pure calculation and asset concerns separate. No new mega-file, duplicate app shell or unbounded version-specific CSS overrides. Co-locate or import styles according to existing conventions; consolidate conflicts only with regression coverage.

**ARCH-03 (P0):** Preserve existing URLs, hash anchors, interactions, assets, test entry points and deployment contract unless a documented equivalent is explicitly approved. Keep actual behavior and data, not just appearance. Do not scope-creep into backend, payment, auth, dashboard or unrelated routes. No secrets, simulated checkout or fabricated production records.

**ARCH-04 (P1):** The current stack is native JavaScript. React Bits and many 21st.dev components are framework-dependent. Evaluate actual upstream source, peer dependencies and license. Use framework-compatible upstream packages directly when suitable; for React-only components, propose a bounded React island with explicit mount/unmount ownership, a build change, rollback plan and bundle impact. Obtain approval before introducing a framework/runtime migration. A full React/Next.js rewrite is not authorized by the desire to use React components. Vanilla ports must be explicitly labeled adaptations, with source and license, not claimed as original packages.

**ARCH-05 (P0):** A fresh checkout/extraction must install and build reproducibly. Keep lockfile synchronized; include necessary build scripts and production output configuration. Do not commit `node_modules`, private tokens or temporary browser files. Use existing static build unless approved changes require a new toolchain. Test the production build as well as development.

## 5. Mandatory skill execution and evidence
Before visual implementation discover actual installed skill names and locations through the coding environment. Open and follow each relevant `SKILL.md` and its required references; run supported workflows, scripts or checks where relevant and available. Do not just repeat skill names in the report. Do not claim external agent, canvas, browser or CLI execution without actual output. Review third-party scripts before execution, protect secrets, do not upload private project files to external services without consent.

| Skill | Required responsibility / concrete output |
|---|---|
| UI/UX Pro Max | Design research, design system, hierarchy and responsive strategy; record findings in `DESIGN.md` |
| Taste / High-End Visual Design | Art direction; identify generic patterns and document rejected alternatives |
| Awwwards | Creative composition and motion concept; no imitation of third-party branding |
| Impeccable | Load relevant context, layout/refinement and audit guidance; run available detector or document why unavailable |
| Jury | Evaluate actual desktop/mobile captures against rubric; report shortcomings, not invented scores |
| Frontend Design Premium / UI UX Designer | Component states, accessibility, consistency and reference fidelity |
| Build Web Apps / browser testing | Real rendered screenshots, interaction checks, console evidence |
| Superdesign | Use for bounded concept exploration if accessible; not a mandatory external upload or a blocker when unavailable |
| Vercel Web Design Guidelines | Accessibility, performance, keyboard and interface quality audit |

Create `docs/SKILL-USAGE.md`: exact skill name, local path/version, guidance actually applied, command/output or artifact, affected files, status (`used`, `unavailable`, `not applicable`), blockers and fallback. If any of UI/UX Pro Max, Taste, Awwwards or Impeccable cannot be found, report it **before** aesthetic implementation; do not silently skip or auto-install unreviewed packages. Ask user for an installation/alternative decision if the mandatory stack is unavailable; continue non-destructive baseline audit in the meantime. Optional skills can be skipped with rationale. Skills are inputs to one unified direction, not competing independent rewrites.

## 6. Mandatory upstream component-library workflow
Actual library research and integration is a requirement, not a name-dropping exercise. Evaluate React Bits and 21st.dev first, then appropriate free/open-source alternatives such as Skiper UI, Embla, GSAP/ScrollTrigger, Motion, Lenis, Radix/Base UI, shadcn/ui or Lucide. These are candidates, not claims of current compatibility, availability or licensing. Inspect exact current upstream component, version/commit, license and dependencies; 21st.dev is a collection and individual components may have different terms. Use official registry/repository where possible. No copying proprietary assets, unsafe install scripts or unsupported dependency claims.

Before implementation deliver `docs/COMPONENT-REGISTRY.md` with: section; candidate component; source URL; version/commit; license; stack compatibility; actual import/install command or reviewed copied source; intended adaptation; budget; reason accepted/rejected. Inspect at least one candidate from each of React Bits and 21st.dev plus two stack-compatible alternatives. Select and integrate **at least one genuine upstream component or library** in a non-protected surface, provided licensing and compatibility permit. Prefer two useful integrations if they improve quality. If React Bits/21st.dev cannot be integrated safely into vanilla architecture, show evidence and propose a compatible adapter/island or alternative for approval; do not invent a clone and claim it is upstream. If no integration meets constraints, obtain explicit exception before declaring the redesign complete.

Suggested evaluation (not mandatory packages): motion reveal for a new editorial section, accessible controls/dialog primitive, or lightweight interaction/scroll helper. Avoid replacing proven shared-phase carousel, card layouts or weave merely to meet a library quota. Do not install multiple libraries for the same function. Prefer tree-shaken imports, local build-time source, attribution and tested fallbacks; no unnecessary CDN runtime or global animation engine. The shipped integration must be visible and exercised in a browser test, with actual source/import evidence, not an unused dependency.

## 7. Visual direction: reference-driven, not generic
Reference PDF page 1: broad visual scene and a calm centered composition. Page 2: concise, expressive type with custom inline imagery. Pages 3–5: illustrated collage compositions, a restrained heading highlight and clear cards. Page 6: layered envelopes/paper and a distinctive transition. Pages 7–8: alternating spacious image/text and minimal curved arrows. Pages 9–10: memorable closing scene/wordmark and a quiet sign-off. User annotations make the description, rare highlights, envelope scene, curved arrows and two-choice journey especially important. Last sketch sets image → short description → two-row gallery → free-weaving stroke relationship; preserve this sequence while retaining search and navbar. Do not copy Studyfy branding, testimonial content or blue/green palette.

Design thesis: an architectural editorial journey from the places people imagine to the businesses that make them possible. The primary visual in each section should read at a glance; use scale, silence and composition, not repeated decorative boxes. Choose a single coherent type family or intentional pairing, verify licensing and self-host where appropriate. The exact reference font is unknown; compare actual type specimens and present the choice, not a fabricated identification. Keep hierarchy and body readability on mobile; use balanced wrapping and fluid scale. Use expressive language specific to REALUX. No default hero metrics or fake social proof.

### Explicit anti-slop rejection list
- Decorative gradients, gradient text, neon, mesh glow, gratuitous glass/blur, random colored blobs and ambient orbit/particle effects. Natural light and shadows inside image artwork are fine; functional masks/fades may be used only when justified and not as decorative gradient styling.
- Unnecessary italic words, arbitrary serif switches, overtracked uppercase eyebrows, artificially numbered headings, giant wrapping headlines, meaningless slogans.
- Repeated arrow-up-right symbols, sparkles, stars, generic emoji, icon badges, meaningless abstract symbols or the same decorative icon throughout. Use navigation arrows where functional and the reference's sparse curved arrows where composition warrants.
- Generic bento grids, rows of identical icon/title/paragraph cards, decorative pill overload, nested cards, repeated shadows and card-in-card UI. The existing approved listing cards and requested four distinct collage compositions are exceptions; do not replace them with generic tiles.
- Fake statistics, fake reviews, unverified partner logos, false scarcity, decorative verification badges, staged customer claims, placeholders pretending to be production data.
- Stock photography, generic illustration packs, image-generated website mockups embedded as UI, repeated crop presented as distinct business photo, buttons with no behavior.

Design tokens, type scale, spacing rhythm, component anatomy and motion rationale belong in `DESIGN.md`. A curated visual language does not excuse contrast, keyboard focus, error states or usability failures.

## 8. Brand contract
Use supplied palette, including exact role boundaries. Targets are not measured screen-pixel quotas; illustration/photo pixels excluded. Neutral 83.5%, brand 12.5%, special effects 4%. Lavender #A58CF4 10% (secondary emphasis/focus), deep purple #433075 2.5% (search, essential CTAs, active states). Lavender 9–11%, deep purple 1–4%, with nominal combined target 12.5% from the latest file. Use `#F2F2F5/#0E0E10` canvas/ink paired by theme; surface `#E5E5EA/#232327`, border `#C9C9D2/#3E3E45`, secondary ink per supplied file. No pure white/black UI tokens. Dolphin #655A7C for unfilled/nav ribbon and outline; Wisteria #BC96E6 scroll fill/morphs; Copper rose #DCBFB6 **only** for connection rays. Amethyst and dark-purple sweep colors follow the file. Do not enlarge decorative areas merely to hit percentages. Preserve reduced-motion solid final heading ink. Fix contrast issues using appropriate documented neutral roles, rather than arbitrarily changing brand.

## 9. Functional requirements and section acceptance
| ID | Priority | Requirement / acceptance |
|---|---|---|
| HERO-01 | P0 | Existing brand, navigation and search remain functional. Both rotating X logos absent; gallery and rays are not removed with them. |
| HERO-02 | P1 | One original architectural ecosystem artwork is the visual anchor. Clean first fold; no clutter of multiple CTA panels or stats. Responsive crop does not cut important content. |
| DESC-01 | P1 | Concise centered statement, custom inline illustrated motifs, no ordinary decorative emoji, readable wrapping at 320px. Use reference page 2; no false claims. |
| GALL-01 | P0 | Two synchronized opposing image rows, shared phase and continuous direction persistence after swipes. Pause/resume and keyboard controls work; clicking opens actual detail. Vertical page scroll remains native. |
| GALL-02 | P0 | Both visible copper-rose rays and their intended interaction retained, with no rotating X. Do not bury them behind artwork or remove via responsive CSS. Reduced motion can render static rays. |
| GALL-03 | P0 | No accidental card activation after drag; no jumps on direction reversal, stuck pointer capture or autoplay during paused/hidden/detail states. Test both rows, forward/backward swipes, close viewer and resume. |
| WEAVE-01 | P0 | Continuous organic free-weaving journey; visible segment follows scroll and earlier portion retracts. No center-screen requirement or forced scrolling; business reveal tied to visible section. |
| WEAVE-02 | P1 | Thin controlled stroke, readable around content, responsive geometry and reversibility. No blocked controls, full-page static line or overlapping text. |
| LIST-01 | P0 | V28 product/service card families retained (`pl-grid`, `sv-stack`); no generic replacements or conversion into identical carousel cards. Preserve existing offering count/categories and detail content. |
| LIST-02 | P0 | Existing listing open/close, image detail, category navigation and keyboard behavior work. Visual changes to approved cards require explicit approval; compare V28 CSS hash and actual screenshot. |
| CAP-01 | P1 | Four distinct layered-image compositions for Discover, Plan, Connect, Grow. Each communicates its actual capability; no icon-grid substitution. Use original standalone artwork and meaningful links. |
| HILITE-01 | P1 | Paper/brush-style lavender emphasis based on annotated reference. At most two prominent heading highlights on homepage unless user approves more; never affect readability. |
| ENV-01 | P1 | Mandatory envelope/paper composition with layered sheets and intentional transition. Use illustrative business use cases, not fictional reviews represented as real. Mobile adapts naturally without illegible overlap. |
| CHOICE-01 | P1 | Exactly two principal journeys: Join/Explore membership and Browse businesses/listings. Spacious alternating layouts, sparse curved arrows. No extra competing CTA. |
| CHOICE-02 | P0 | Membership preview remains honest if signup/payment backend absent. No pretend successful registration or checkout. Browse links to existing discovery. |
| TOOLS-01 | P0 | Keep native working EMI and area controls, numeric functions, current config and output accuracy. Existing 14 calculation tests must pass; add cases if logic changes with authorization. |
| TOOLS-02 | P1 | Reference-inspired modern calculator workspace: readable live results, accessible sliders, presets only if useful, charts from real computed values. No fake data graphics or needless extra container. |
| END-01 | P1 | Strong closing artwork/REALUX wordmark, clear footer links, restrained “Thanks for exploring” or equivalent sign-off. Do not invent external social links or policies. |
| THEME-01 | P0 | Light/dark switch remains functional and persistent as currently implemented. Both themes readable and branded; no unexpected reset. |
| DATA-01 | P0 | Preserve real source data and mark examples as illustrative. No fabricated verification claims, testimonials or metrics. |

Order in §7 is a visual priority; exact intervening sections may be proposed, not silently changed. No approved protected feature may be removed to make whitespace.

## 10. Original imagery and asset pipeline
Generate new high-quality standalone images where necessary. Keep the existing locally generated artwork if it fits. No remote stock image requests, no rasterized website UI. For each asset record subject, purpose, source/generation method, rights/attribution if applicable, dimensions, output path and intended crop in `docs/ASSET-MANIFEST.md`. If image generation is unavailable, explicitly flag missing visuals and request/retain existing generated assets rather than fabricating a successful generation or using stock. Do not represent generated buildings as actual properties without clear illustrative labeling. Use WebP/AVIF where appropriate, responsive `srcset` or equivalents, width/height and lazy loading below fold; preload only actual critical artwork. Keep readable contrast on image-overlaid text. Preserve gallery and card aspect ratios where approved.

## 11. Responsive, accessibility and performance
**P0:** 320, 360, 390, 430, 768, 1024, 1440, 1920 CSS px layouts; verify desktop and touch/mobile interactions. Test at 200% zoom where feasible. No page-level horizontal overflow (intentional inner gallery scrolling allowed), clipped text, overlapping controls, content trapped by scroll or hidden essential content. Ensure coherent focus/DOM order, visible focus, semantic links/buttons, accessible labels, escape and focus return for modal, sufficient contrast (WCAG AA target, body text 4.5:1, large text 3:1), target size aim 44px, no disabling browser zoom. Respect reduced motion and stop decorative loops offscreen or on hidden tabs. Use `requestAnimationFrame` only where necessary, passive listeners when applicable, no unnecessary forced layouts, clean observers/listeners.

**P1 performance targets (not claims):** aim LCP <= 2.5s, CLS <= 0.1, INP <= 200ms on representative conditions where measurable; lab measurements are not field CWV proof. Capture baseline and new build asset sizes; aim for no more than 10% increase in initial transferred JS/CSS without documented justification, keep new first-fold art optimized (target <= 350 KB per responsive hero variant), defer below-fold assets. Record actual metrics and method, not guessed device frame rates. Test scroll/gallery on throttled mobile emulation and on a physical midrange Android if available; otherwise label physical-device performance unverified. Do not introduce heavier animations to fix purely visual issues.

## 12. Required design and development workflow
**Gate A — baseline, no code edits:** inventory actual source, run existing tests/build, capture desktop/mobile screenshots if possible, identify current defects vs V28/V31 and exact component ownership. Document baseline hashes of protected card CSS and calculation logic. Audit skill availability and library candidates. Deliver `docs/BASELINE.md`, `docs/SKILL-USAGE.md`, `docs/COMPONENT-REGISTRY.md`, `docs/REDESIGN-PLAN.md` (files to change, risks, rollback, protected components). Request approval of major layout/stack changes, not every tiny CSS refinement. If baseline is broken, preserve evidence and propose fix, not a restart.

**Gate B — visual direction:** reference mapping, real type specimens, art direction, responsive composition, original assets, motion plan. Use one coherent direction; explore only material alternatives. Obtain approval before protected visual changes, framework migration, deleting existing features, or external upload. If user approves the full plan, implement its bounded scope without asking on every component.

**Gate C — implementation:** incremental commits or checkpoints: hero/description/gallery integration; editorial and weave; cards only allowed fixes; envelope/choices; tools/footer; final consolidation. Run relevant checks after each phase. Keep actual project modular; new styles isolated by ownership; remove dead code only if dependency analysis proves safe and not protected. Add tests for new interactions. No unrelated refactors or broad restarts.

**Gate D — review:** capture actual rendered screenshots of first fold and each major section in light and dark at 390 and 1440 px (additional widths per §11). Compare side by side with reference and baseline. Record mismatch ledger: evidence, intentional deviation or fix. Use Taste/Awwwards/Impeccable/Jury findings as relevant, with artifact references. Fix in bounded review passes; don't discard direction. Do not submit generated concepts as actual screenshots.

**Gate E — release:** rerun tests against built output, compare protected behavior and assets, ensure all P0 criteria pass, list P1 failures. If browser cannot run, do not claim release-ready visual quality; label incomplete visual QA and provide exact reproducible steps. Produce separate candidate archive; never overwrite live site.

## 13. Release acceptance and test evidence
Run baseline commands (as present in V31): `npm run check`, `node tests/calculations.mjs`, `node tests/recovery.mjs`, `npm run build`. Existing browser tests: `tests/v28-browser.py`, `tests/tools-browser.py`; inspect requirements and run with appropriate browser support. Add automated tests for new components, theme/focus state, pause/direction, swipe vs scroll and narrow layout. If an approved architecture change adjusts tests, retain equivalent coverage; never weaken assertions solely to pass. Run a fresh-install build with the lockfile where applicable.

| Gate | Evidence required |
|---|---|
| Preservation | Git diff/file inventory; V28 card stylesheet hash comparison; protected logic comparison; behavioral interaction tests |
| Real skill use | `docs/SKILL-USAGE.md` with actual findings and paths/artifacts, core unavailable decisions documented |
| Library integration | registry, lockfile or vendored source, attribution, real import and exercised interaction; approved exception if necessary |
| Visual fidelity | actual screenshots and reference mismatch ledger for all §9 sections |
| Responsive | browser widths, theme checks, overflow scan and interaction evidence |
| Accessibility | keyboard/focus/labels/reduced motion and contrast evidence; unresolved issues documented |
| Performance | baseline/new asset sizes, lab results and limitations, gallery reversal checks |
| Deployability | complete modular source, passing build, actual deployment config and artifact; no public deploy without permission |

**Hard failures:** missing protected feature; generic replacement of approved cards; new monolithic HTML delivery; fabricated skill/library usage or test results; skipped mandatory gates without approval; fake reviews/data; non-working build. These are failures regardless of visual polish.

**Design review rubric (proposed project-specific targets, not an external award):** reference fidelity 25; composition/hierarchy 20; typography 15; original imagery 15; coherent motion 10; responsive craftsmanship 10; intentional microinteractions 5. Score based on actual screenshots and interactions with reasons; target 85/100 after all hard gates, not a guarantee of subjective quality. User's approval supersedes agent aesthetic score.

## 14. Final deliverables
Full modified repository (not just `index.html`), separate deployable archive, original backup location, root `AGENTS.md`, `DESIGN.md`, all requested docs, changelog, generated assets with manifest, integration source and license notices, actual screenshots/QA artifacts, test results and deployment/rollback instructions. Keep screenshot artifacts outside deployed output. Summarize exact changes, unchanged features, actual libraries and skills used, known issues and unverified claims. No fabricated confidence, no backend completion claim. Deliver candidate with clear approval status and exact commands to review it.
