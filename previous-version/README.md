# V28 current release

See [V28-CHANGES.md](V28-CHANGES.md) for the current implementation and test scope. Earlier notes: [V27](V27-CHANGES.md), [V26](V26-CHANGES.md). The information below describes earlier releases and is retained for history.

# V25 update

See [V25-CHANGES.md](V25-CHANGES.md) for current behavior and verified results. The business ribbon has no visible unfilled guide; existing color budgets are historical targets, not measured pixel coverage.

# REALUX V24 — Skiper UI motion integration

See [SKIPER-INTEGRATION.md](SKIPER-INTEGRATION.md) for current changes, attribution and validation. The following describes the inherited V23 functionality.

# REALUX V19 — ribbon journey

Updated V18 discovery frontend. The six existing categories, sample listings, dual synchronized DOM galleries, search, image viewer and theme switch remain. No backend or live business data is added.

## Deploy
Node 22.x; no runtime dependencies or secrets. Run `npm run check` for syntax/local imports, `npm run build` for dist, `npm run dev` for local HTTP preview. Vercel: extract ZIP, upload root, framework Other, build command `npm run build`, output `dist`. Included vercel.json configures these. Open Graph assumes https://realux.in; change URL if deploying to another permanent domain.

## What's different
- `stack.js`: normal-flow cards instead of ScrollStack pinning. No snap, forced scroll, blur or occlusion. Contact-aware liquid-style interaction wash behind card content.
- `ribbon.js`: one continuous SVG path with full loops, alternating arcs, a Dolphin track and Wisteria fill. Actual cumulative lengths are linked to vertical scroll milestones. Each category owns its top-centre node, morphing from a thin strip into its real SVG silhouette with a small scale pop. No shared moving icon. Reverse scroll reverses the reveal locally.
- `text-reveal.js`: last section heading receives sequential word-level colour sweep with separate light and dark effect tokens; final ink is the theme's neutral text colour. No hero text reveal added.
- `journey.css`: independent business cards with 2×2 listings, larger fan, theme-aware surfaces, ribbon and organic image/card wash. Mobile spacing is adjusted separately.
- `ribbon-menu.js`: retains the staggered ribbon menu, adds the new two-colour route treatment.
- `viewer.js` and `carousel.js`: retained from V18. Image preview freezes background animations, final modal close resumes them immediately; a non-interactive return clone animates separately. Galleries are lightweight custom DOM implementations, not the original React Bits WebGL runtime. Native page scroll remains available.
- `BRAND-PALETTE.md`: exact design budgets and colour assignments. Photography and artwork excluded from the proportions.

## Verification and limitations
Source syntax/import check and static production build passed. Browser checks use test-only inlining of the built CSS and original ES modules because network navigation to local HTTP is blocked in this environment. Remote stock images were blocked for testing, so local WebP and illustrative fallback imagery are shown. Live Vercel deployment, actual device frame rates and remote image availability have not been verified. This is a frontend prototype, not a production marketplace.

## V21 changes
See VALIDATION.md for source changes, offline browser smoke test and integration limitations. Deploy the project root with the included vercel.json; `npm run build` copies the modular site into `dist/`. The existing colour budget and approved special-effect palette remain unchanged.

## V22 — planning tools
A native JavaScript adaptation of the React Bits Magic Bento grid (https://reactbits.dev/c/components/magic-bento) is integrated after business discovery, before the closing section. The project deliberately remains dependency-free: no React or Hugeicons runtime was installed. The tools use inline SVG, a pointer-local neutral spotlight, subtle one-time entrance motion, accessible native form controls and a responsive grid. No particles, continuous canvas, tilt, or magnetism. The original supplied component was incomplete; this is an independently implemented adaptation, not a verbatim upstream component.

- `src/tools/calculations.js` — pure numeric functions, no UI or network.
- `src/tools/config.js` — tool definitions, input defaults and result descriptions.
- `src/tools/visuals.js` — computed SVG diagrams and charts.
- `src/tools/magic-bento.js` — bento motion, visibility and pointer handling.
- `src/tools/index.js` — form rendering, live calculations, navigation and reset.
- `src/styles/tools.css` — responsive layout and theme styles.
- `tests/calculations.mjs`, `tests/tools-browser.py` — regression checks.

Calculators use illustrative inputs, all calculations are local and no financial data is transmitted or persisted. Stamp duty requires the applicable state-specific inputs; no statutory rates are claimed. Loan eligibility is a hypothetical affordability calculation. Rent vs buy compares cash outlays, not net wealth. Vastu is an orientation reference, not a scientific assessment. Brand allocations remain design targets, not pixel measurements.

Run `npm run check`, `node tests/calculations.mjs`, and `npm run build`. Deploy the project root on Vercel using the included configuration. `dist` is generated, not committed. Offline browser tests use Python Playwright and Chromium.

## V23 — Quick homepage tools
Replaces the V22 six-card selector and separate workspace with only two directly usable bento cards: EMI and area conversion. Native range controls update values and SVG graphics in place; no typing, submit button, modal or navigation. Homepage presets in `src/tools/quick-tools.js` are intentionally bounded: loan ₹5 lakh–₹2 crore (₹1 lakh steps), annual interest 5–15% (0.25-point steps), tenure 5–30 years (1-year steps), and floor area 100–10,000 sq ft (50 sq ft steps). The area card shows square metres and square yards simultaneously. These are UX presets, not eligibility rules. Advanced calculator definitions and pure functions remain available for the future Tools page, which is not implemented or linked yet. No new dependencies or palette changes.
