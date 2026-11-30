# REALUX V27: stroke, name animation, theme switch, stack cards

Changes against V26. Same dependency-free static site; deploy exactly as before (`npm run build`, output `dist`).

## Scroll stroke (Skiper19)
- Nothing is painted at rest: no track, no guide, no dot. The pathway is never visible, only the stretch you are scrolling through.
- The stroke is a finite trail that follows scroll. It grows from a thin tail to a bold head and is rubbed out behind the head, so it is not on screen all the time. Tail length is `tail` in `src/components/ribbon.js` (about one screen of scroll).
- Thickness changes along the stroke (about 14% at the tail to 100% at the head), built from 36 overlapping dashes of one path.
- The supplied Skiper19 scribble is still the opening contour (lighter on phones because its loops are tight).
- The line now runs between cards: from the bottom edge of a card to the icon above the next one. Behind a card nothing is drawn.
- Reversing scroll rewinds it. Reduced motion hides it and shows the icons.

## Text animation (Skiper31)
- Not scroll based. It plays when the thing comes into view.
- Hero REALUX wordmark: CharacterV3 equations (x = 90 x distance, rotate = 50 x distance, y = -20 x |distance|, scale .75 to 1). Plays once when the logo is on screen.
- Business names: CharacterV1 equations (x and rotateX = 50 x distance). Plays when the route icon above has formed, and re-arms when you scroll back above it.
- Distance is measured from the true centre of the word so the fan-in is symmetrical. Offsets are capped so long names stay reasonable on a phone.
- `src/components/scroll-characters.js`.

## Business cards
- The business name now sits under the route icon (it is the section's real `h2`, moved out of the card). Fixes the black block that V26 showed there: `#businessField` redefined `--bg` as near black in `hero.css`.
- Removed: "Business category", "02 / 06", "Explore offerings", "Illustrative listings", and the fan of five thumbnails.
- One universal listing card (`src/data/businesses.js`): image, badge for the kind of thing, three facts, title, one line and a short description. The whole card is the button. Four per category.
- Phones: swipeable row with the next card peeking and a progress indicator. 720px and up: two columns, the second stepped down.
- Duplicate photos fixed (Renovation and Site preparation used the same image; other categories repeated photos). All 12 added photo ids are unique.
- The category button is one clear call to action. Its label was nearly invisible light grey on grey in V26.

## Theme switch
- New control: a small skyline in a pill. The sun sets into a moon and the windows light up. Keyboard accessible (`role="switch"`).
- The page change is revealed from the knob with a soft, feathered edge (Skiper26 mask idea, circle-blur family) using a registered `--vt-r` property. Browsers without View Transitions switch instantly. Reduced motion switches instantly.

## Files
New: `src/styles/v27.css`, `src/data/businesses.js`, `tests/v27-browser.py`. Rewritten: `business-content.js`, `ribbon.js`, `scroll-stroke.js`, `scroll-characters.js`, `theme-transition.js`. Small edit: `hero.js` (search reads `chapter.dataset.title`). Removed obsolete tests `skiper-browser.py` and `browser-smoke.py`.

## Verified
`npm run check`, `npm run build`, `node tests/calculations.mjs`, `python3 tests/v27-browser.py` at 390, 768 and 1440 px: no horizontal overflow, no stroke at rest, stroke draws and fully retracts on the way back, names play and re-arm, image viewer and category dialog open, theme switch works, no page errors. Screenshots were reviewed in light and dark.
Not verified: real Unsplash photos (blocked here, mock photos used), real Android frame rate, live Vercel deployment.

## Attribution
Skiper UI, Gurvinder Singh (@gurvinder-singh02), https://skiper-ui.com/. Skiper19 (inspired by comgio.ai) geometry, Skiper31 character equations, Skiper26 mask idea. Adapted for REALUX; no paid licence assumed. Credit stays in the footer.
