# Component registry

| Candidate | Evidence | Decision |
|---|---|---|
| React Bits ScrollReveal | Official DavidHDev/react-bits source downloaded in library-evidence/react-bits-scroll-reveal.jsx; imports React, GSAP, ScrollTrigger | Rejected for this scope: adds React for a text treatment and conflicts with restrained heading motion. Not integrated. License API snapshot retained. |
| 21st.dev | Official serafimcloud/21st README and repository license snapshot retained | Catalog reviewed, not integrated. Individual component licensing is not established by repository license. Specific component-level evaluation remains incomplete; no usage claimed. |
| Embla Carousel | npm version/license/unpacked size in library-evidence/embla.txt | Not installed: replacing protected shared-phase gallery would be unjustified. |
| Motion One DOM 10.18.0 | npm package, lockfile, MIT license copied to library-evidence/motion-license.txt | Integrated solely for envelope sheets through src/editorial-motion.js, bundled by esbuild to src/vendor/editorial-motion.js (~10 KB raw). No React dependency. |
| Existing Skiper adaptations | V28 SKIPER-INTEGRATION.md | Retained existing vanilla adaptations, not claimed as direct React package integration. |

Research evidence is dated to this workspace session. React Bits source was downloaded from main, not pinned to an immutable commit. No new third-party component replaces the carousel, cards or calculator engine.
