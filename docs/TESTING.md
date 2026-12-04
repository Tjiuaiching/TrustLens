# Testing

Use Node.js 22.12 or later and the committed lockfile:

```sh
npm ci
npm run lint
npm run test -- --maxWorkers=1
npm run build
npm audit
```

Use `npm.cmd` in PowerShell if necessary. Single-worker execution avoids resource-sensitive DOM timeouts without increasing timeouts or weakening assertions.

## Current verification

The suite contains **394 passing tests across eleven files**: original engine 72, workspace 38, assets 7, localization 72, bilingual interface 28, interface 23, Home navigation 29, additional engine audit 18, phishing regressions 60, evaluation/context regressions 43 and evaluation interface 4. Lint and strict production build pass; npm audit reports zero vulnerabilities. Dependency audit results are not a security certification.

Coverage includes empty/short/long input, language uncertainty, privacy relevance, EN/ID and mixed wording, negation, narratives beside active requests, exceptions, exact UTF-16 offsets, overlapping evidence, unique contributions, caps, contextual actions, safe rendering, neutral zero results, locale changes, stale snapshots and fresh navigation. Original mascot hashes and required derivative files are checked.

The frozen 32-case evaluation is separate from Vitest and its misses do not count as passing regression tests. See [evaluation](EVALUATION.md) and `evaluation/README.md`.

## Production HTTP checks

```sh
npm run preview -- --port 4173 --strictPort
# In another terminal:
node scripts/check-preview.mjs http://127.0.0.1:4173
```

The script checks six document routes, three app assets and eighteen mascot paths, including image MIME types and byte sizes. Run it against the actual HTTPS deployment URL after release. It verifies delivery, not interactive browser behavior.

## Manual browser QA

Browser automation was unavailable in the verification environment. These checks remain distinct from DOM and HTTP tests:

- Both EN/ID layouts at desktop, tablet and 390px/320px phone widths; inspect wrapping, overlap and horizontal overflow.
- Direct route refreshes, image loading and the browser console.
- Language switching with preserved input, score, selection and evidence.
- Home clues, fresh investigations, editing/stale results, reanalysis and reset.
- Keyboard focus and tabs, touch navigation, screen-reader announcements and reduced motion.
- Observed network activity: submitted text must not produce analysis requests; language preference must be the only persistent case-related storage.
