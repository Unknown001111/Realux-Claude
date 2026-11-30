# V26 current release

See [V26-CHANGES.md](V26-CHANGES.md) for the current implementation and test scope. The information below describes earlier releases and is retained for history.

# V25 update

See [V25-CHANGES.md](V25-CHANGES.md) for current behavior and verified results. The business ribbon has no visible unfilled guide; existing color budgets are historical targets, not measured pixel coverage.

# REALUX V19 — colour usage contract

The new references supply Dolphin (#655A7C), Wisteria (#BC96E6), Amethyst (#AB92BF) and Dark purple (#210B2C). They are isolated effect tokens, not replacements for the core REALUX brand colours. Linen and Sunglow from the reference swatches are not used. The pale Amethyst tint (#D8C7E5) is a new derived choice.

## Exact design allocation
These percentages total 100% as a visual budget across the interface, excluding photography and illustrative artwork. They are not measured pixel coverage; the visible ribbon/shine share changes with scrolling, device size and theme. Theme-paired neutral roles share one allocation rather than being counted twice.

| Group | Allocation | Hex / use / purpose |
|---|---:|---|
| Base | 83.5% | Neutral surfaces, readable text, hierarchy |
| Brand | 12.5% | Recognizable accents, actionable controls |
| Special effects | 4.0% | Ribbon, text sweep, exclusive connection rays |
| Total | 100% | |

### Base colours — 83.5%
| Role | Light | Dark | Target | Purpose |
|---|---|---|---:|---|
| Main canvas | #F2F2F5 | #0E0E10 | 56% | Navigation, hero, business field, footer |
| Surface | #E5E5EA | #232327 | 16% | Business cards and elevated surfaces |
| Main ink | #0E0E10 | #F2F2F5 | 7% | Headlines, logo, primary content |
| Borders | #C9C9D2 | #3E3E45 | 2% | Separators, outlines, card edges |
| Secondary ink | #565660 / #63636E | #9A9AA6 / #C9C9D2 | 2.5% | Description, metadata and supporting labels |
Other existing neutral variants are included in their nearest surface or ink role. No pure black or pure white UI tokens.

### Core brand — 12.5%
| Colour | Hex | Target | Use |
|---|---|---:|---|
| Lavender | #A58CF4 | 10% | Secondary emphasis, focus states in dark theme, subtle liquid interaction washes; inherited pale lavender #E1D9F6 belongs to this family |
| Deep purple | #433075 | 2.5% | Search, primary CTAs, purposeful active states |
These remain within the requested 9–11% and 1–4% ranges. The ribbon and text effect do not consume this brand budget.

### Special effects — 4.0%
| Colour | Hex | Target | Use |
|---|---|---:|---|
| Dolphin | #655A7C | 1.4% | Unfilled journey and navigation ribbon, icon outline |
| Wisteria | #BC96E6 | 1.6% | Scroll-filled ribbon and connected category morphs |
| Pale Amethyst | #D8C7E5 | 0.25% light only | Final heading before the sweep |
| Dark purple | #210B2C | 0.25% light / 0.25% dark | Light-theme shining edge; dark-theme initial text |
| Amethyst | #AB92BF | 0.25% dark only | Dark-theme shining edge |
| Copper rose | #DCBFB6 | 0.5% | Ecosystem connection rays only, never buttons or ribbons |
Text effect subtotal 0.5% per theme; only two effect colours are active in any one theme. Final text uses the base ink. Motion is decorative; reduced-motion displays solid final ink immediately. The dark initial effect is intentionally low contrast and temporary, not a body text colour.

## V20 adjustment
Initial text effect uses #756080 in light theme and #A38EAF in dark theme as provisional readability tints. The brand allocation is unchanged. Contrast and sweep distinction require browser validation.
