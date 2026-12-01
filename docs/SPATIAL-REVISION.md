# Ecosystem route revision

The active modular redesign branch is the implementation baseline. V28 establishes the product and service card interactions. The V31 recovery archive supplies its individual listing illustrations.

| Changed file | Purpose |
| --- | --- |
| src/components/scroll-stroke.js | Six authored sets of waypoints turn into connected cubic splines. Each section maps its scroll interval onto distance along the curve. A local climb or offscreen turn can therefore play forward and retrace on reverse scroll. |
| src/components/ribbon.js | Measures category positions at layout time, paints a rounded floor and shallow exposed edge beneath each, and masks the ink inside each floor. A narrow front lip and landing let the stroke emerge while leaving the content readable. The existing tapered tail recedes behind the moving head. |
| index.html | Places the search brief beside the model on wider screens. Adds two custom inline drawings of a floor plan and material sample to the description and reuses the brand symbol at the ray junction. |
| src/styles/editorial.css | Defines the responsive hero spread, tighter card type, upright text, compact category headings and the junction symbol. |
| src/components/business-content.js and assets/listing-*.webp | Uses the corresponding V31 illustration in each listing while preserving its existing interaction. |
| audit/spatial | Rendered hero and developers-section screenshots at phone, tablet and desktop widths. |

Reference review included the Taste Skill homepage in Chromium at 390, 1024 and 1440 pixels. Its responsive headline scale and separation of opening statement from examples informed the REALUX hero and gallery rhythm. The drawing follows the user's over-and-under annotation. Depth is produced by SVG layering and occlusion. The route stays deterministic across visits.

Design inputs included Taste, Hallmark, UI/UX Pro Max, Impeccable and the uploaded Better Layout and Choreograph guidance. Website Builder guidance was consulted. Implementation remains local vanilla JavaScript. Responsive checks use Chromium emulation. Physical-device performance and a section-by-section computed typography inventory remain unverified.
