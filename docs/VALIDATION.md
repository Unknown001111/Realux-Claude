# Validation — review candidate

## Passed with recorded evidence
- `npm run check`: module syntax and local imports.
- `npm run test:calculations`: 14 numerical/input-validation checks; engine unchanged from V28.
- `npm run build`: static dist generation plus locally bundled Motion One.
- `npm test`: 12 tests against production output, desktop and mobile. Gallery and card presence; both rotating mark nodes absent; 24 ray paths; keyboard direction; search; listing image open/close; theme; membership; calculator controls; drag suppression; pause; short trail advance/reverse; reduced motion; artwork; focus return.
- Responsive matrix: 320/360/390/430/768/1024/1440/1920 in light/dark, 16 cases. No measured page overflow, uncaught JS error or broken visible image. Evidence: audit/final-responsive.json.
- Cards CSS SHA-256: c6260ddaa461e7a2aeecdc0d54dee5f6ee299ce58be39727dbb015ad7ba14710, identical to V28.
- Calculations SHA-256: 15d644a7feee3618cdf9264f2b88482639f7dcf71f4fb9c9f1c0128db3294077, identical to V28.

## Actual visual review
Chromium screenshots in audit/screenshots/final-* at 390 and 1440, light/dark, eight section positions. Screenshots capture real HTML, CSS, JS and generated local artwork, not generated page mockups. View-image review examined hero typography/image, gallery geometry/rays, listing layout, mobile description, capability hierarchy and envelope sheets. Fixed inherited narrow hero width, mobile words merging when line breaks hide, and screenshot framing. Full-page snapshots taken without scrolling may omit observer-driven gallery images; use dedicated gallery captures as evidence.

## Open items / no acceptance overclaim
- Impeccable reports 38 findings in audit/impeccable-findings.json, mostly inherited markup/card utility text and borders. Source scanner cannot fully resolve dynamically rebuilt listing DOM. Not all findings are adjudicated; no clean audit claimed.
- Axe scan at 390px light theme: zero violations in WCAG 2 A/AA and 2.1 AA rules (audit/axe.json). This limited scan is not WCAG certification. No independent blind Jury score, measured field CWV or physical Android frame-rate test.
- Automated pointer swipe covers first row; full touch-device matrix, second-row touch inertia, tab-hidden pause and exhaustive filter behavior still require deeper coverage.
- Six original category images are reused across illustrative listings. No stock requests execute, but individual illustrative listings lack unique artwork.
- Reference composition is adapted, not exact reproduction. Capabilities are staggered photographic model compositions; more sophisticated multi-object collage remains a design refinement opportunity. Mobile envelope intentionally stacks sheets for legibility.
- 21st.dev catalog reviewed; exact component candidate assessment incomplete. Superdesign not run; UI/UX Pro Max unavailable. No claims otherwise.
- Membership, authentication, payment and real business contact are not implemented. Data and displayed ratings/prices are inherited illustrative examples, not real claims.
- Old layered V28 CSS is retained to protect existing card appearance; the new editorial stylesheet still contains some refinement overrides. Full stylesheet consolidation deferred to avoid untested protected changes.

The candidate is runnable and reviewable, but the full master acceptance checklist is not certified complete.

## Detector triage
Most cramped/listingtext warnings refer to the initial fallback markup that business-content.js replaces at runtime. Brand-copy border is removed by the final stylesheet. Actual new UI needs rendered evidence rather than blanket rule suppression. Dialog border/shadow warnings and inherited gradient text/striped chart styles remain review items; charts use stripes to distinguish data, while the existing end-heading sweep uses the palette effect contract. No rules were suppressed.
