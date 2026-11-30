# REALUX redesign candidate

Static modular frontend, Node 22+ recommended.

```sh
npm ci
npx playwright install chromium
npm run check
npm run test:calculations
npm run build
npm test
node scripts/serve.mjs dist
```

Preview: http://localhost:4173. Browser tests automatically serve built output on 4174. Build before running tests. `npm run build` bundles the envelope motion and copies source/assets into dist. Vercel configuration: framework Other, build `npm run build`, output `dist`. Public deployment requires separate authorization.

See DESIGN.md, PROTECTED-COMPONENTS.md and docs/VALIDATION.md. `audit/screenshots/final-*` are actual browser captures. `previous-version` preserves supplied V28; `legacy-root` preserves the later simplified page; Git branch `preservation-baseline` is the recovery checkpoint. Complete original snapshot: backups/realux-pre-master-redesign.tar.gz.

This is a frontend with illustrative listings and generated architecture. Membership, payments, accounts and business contact are not connected. Do not present it as an active commercial service.
