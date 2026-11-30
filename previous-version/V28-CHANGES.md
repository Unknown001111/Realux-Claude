# REALUX V28: free-weaving stroke, two card families, new planning tools

Changes against V27. Same dependency-free static site; deploy as before (`npm run build`, output `dist`).

## Scroll stroke
- The pen now weaves freely from one edge of the screen to the other, always travelling down the page. It is no longer pulled to the centre to meet each icon, and nothing about a business depends on where the line goes.
- It sits on the reading line (two thirds down the screen) and follows scroll exactly: scroll position maps onto distance along the path through a height table built from the same curves.
- The visible trail is short (about a third of a screen, longer for the opening scribble) and is rubbed out behind the pen. Measured on rendered screenshots, the line covers roughly 1 to 2 per cent of the screen and never fills it.
- Each icon knocks the line out behind it with a halo, and the business name has a soft halo, so the line passes behind them cleanly.
- The supplied Skiper19 scribble is still the opening. The weave is generated from a fixed seed, so it is the same on every load. Tune it in `weave()` (`src/components/scroll-stroke.js`): sweep height, how far sweeps reach, trail length (`tail` in `ribbon.js`).
- Reduced motion hides the line and shows the icons.

## Cards: two families, no swiping
- Product businesses (developers and property sellers, furniture suppliers, material suppliers): listing cards. One featured card with a photo, price, place, three facts and the seller, and three compact rows beside or under it. On a phone they stack.
- Service businesses (construction companies, interior designers, architects and professionals): profile cards. Photo banner that fades into the card, firm monogram, name, one-line pitch, the service and city, and three numbers (rating, time, rate). Wider screens alternate the photo to the right and the left.
- Whole card is the button. Horizontal swipers and progress dots are gone.
- Content for both is in `src/data/businesses.js` (`kind: 'product' | 'service'`). All figures are sample content.

## Planning tools
- One console with a switcher (Loan EMI, Area) instead of two stacked cards with thin sliders.
- The result comes first and stays in view on phones while you adjust. Rulers replace sliders: a tick scale, a needle and a value bubble over the native range input (keyboard, touch and screen readers still work). Segmented presets under loan amount, tenure and area.
- EMI: loan versus interest bar, and a chart of where each year's payments go (interest is heavy early, loan repaid grows). Area: square metres, square yards, and real yardsticks (car bays, badminton courts), plus a footprint drawn to scale on a 10 ft grid.
- Removed the hover spotlight effect (`magic-bento.js`).

## Files
New: `src/styles/cards.css`, `tests/v28-browser.py`. Rewritten: `business-content.js`, `ribbon.js`, `scroll-stroke.js`, `src/data/businesses.js`, `src/tools/index.js`, `src/tools/quick-tools.js`, `src/styles/tools.css`, `tests/tools-browser.py`. Removed: `src/tools/magic-bento.js`, `tests/v27-browser.py`. Card styles moved out of `v27.css`.

## Verified
`npm run check`, `npm run build`, `node tests/calculations.mjs`, `python3 tests/v28-browser.py` (320, 390, 768, 1440 px) and `python3 tests/tools-browser.py`: no horizontal overflow, no stroke at rest, stroke draws and retracts on the way back, names play and re-arm, viewer and category dialogs open, theme switch works, calculators give the expected figures (EMI 43,391 and 10,607 cases, area conversions), presets and rulers stay in sync, tabs work from the keyboard. Light and dark screenshots reviewed.
Not verified: real Unsplash photos (blocked here; placeholder images used), real Android frame rate, live Vercel deployment.

## Attribution
Skiper UI, Gurvinder Singh (@gurvinder-singh02), https://skiper-ui.com/. Skiper19 scribble, Skiper31 character equations, Skiper26 mask idea. Credit stays in the footer.
