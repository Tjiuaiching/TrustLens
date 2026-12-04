# Refinement verification record

Date: **December 4, 2026** (client date). The original 72-test suite remains unchanged. The first final audit fixed compatibility normalization in two secondary engine checks. The follow-up phishing audit expands contextual coverage in engine 1.1.0; numerical weights, caps, thresholds and bundled examples remain unchanged. This report separates executed checks from unverified browser behavior.

## Engine 1.2.0 final verification

The owner-evaluation work continues the completed earlier audits below. Source and all original 342 test cases remain; assertions were updated only for approved zero-heading/pose, compact fictional-label and reported-training behavior. No assertion, timeout, lint rule or strict compiler option was weakened. Five existing parameterized cases expand with the new registry/mascot entries; new evaluation suites add 43 engine/development and four DOM tests.

| Check | Executed result |
| --- | --- |
| `npm.cmd run test -- --maxWorkers=1 --reporter=json --outputFile=tmp/evaluation-delivery-final-tests.json` | **394 passed, zero failed, eleven files**, success true / exit 0 |
| Composition | 72 original engine + 38 workspace + 7 assets + 72 localization + 28 bilingual DOM + 23 original DOM + 29 Home-entry + 18 earlier audit + 60 phishing + 43 owner/development + 4 evaluation UI |
| `npm.cmd run lint` | Passed, zero warnings/errors |
| `npm.cmd run build` | Passed, strict TypeScript and Vite |
| `npm.cmd audit --json` | Zero reported vulnerabilities; dependency manifests/lockfile unchanged |
| Owner development fixtures | 15 completed, zero rejected; all declared concepts represented and ceilings met |
| Frozen evaluation (not unit-test count) | 32 cases: 30 accepted, two correctly rejected, seven missed concepts in six cases; all acceptance/ceiling/floor expectations met |
| Production HTTP | Six document routes + three app assets + eighteen mascot paths passed, correct MIME and SHA-256 bytes |
| PDF | Seven rendered pages, 75 in-bounds text boxes, no detected text overlap; current engine label and preserved team content |
| Browser | Fresh isolated production-tab attempt on port 4184 failed: “The browser access host is unavailable.” |
| Freeze integrity | Final manifest’s 13 engine/rule/type hashes and the original pre-tuning holdout hash match; the first source manifest is retained separately |

All prior test files remain. Preliminary failures exposed intentional old UX expectations, a new test stylesheet-path loading error and an unscoped finding-details query. They were corrected while preserving/strengthening the relevant assertions. Single-worker execution keeps the existing DOM timeout reliable on this machine. The first holdout execution followed development verification. A later independent code review reproduced three P17 safeguard-negation errors on new development cases (0 passed / 3 failed), then fixed them (all 43 development tests passed). The first freeze and results remain unchanged. A final manifest records that correction, followed by a verification rerun of the already-seen fixed set; this is not a new unseen evaluation and its seven missed concepts were not used for tuning. Full results, including failures, are in EVALUATION.md and evaluation/*.json.

DOM tests verify localized zero-result headings, exact approved EN/ID dialogue, investigating pose, retained informational observations, nonzero-low behavior, narrative recommendations, excluded base weight, partial-language notices, About summaries, and computed neutral CSS declarations loaded from source. These are not browser rendering or responsive visual checks. Actual viewport/overflow, touch, screen-reader behavior, browser console and observed-network inspection remain **unverified**. No screenshot or browser pass is fabricated.

## Earlier independent audit

The subsequent [phishing audit addendum](PHISHING-AUDIT.md) records the high-priority owner fixture, confirmed root cause, before/after scores, 26 independent fictional fixtures and 60 additional regression tests. It continues the completed review below, without replacing its security/history/team work. Latest: **342 tests passed, zero failed, across nine files**, using `npm.cmd run test -- --maxWorkers=1`; strict lint/build passed, npm audit reported zero vulnerabilities and production route/asset checks passed. Default/two-worker runs hit resource-sensitive existing DOM timeouts; the failing workflow passed in isolation and the complete single-worker run passed without changing any assertion or timeout. The production-browser attempt on port 4183 remained unavailable.

**282 tests passed, zero failed, across eight files**: all 264 existing cases plus 18 independent fixtures. The new tests first reproduced three failures (15 passed / 3 failed), then passed after the narrow fixes. Final lint, strict production build and npm audit passed; npm reports zero vulnerabilities. Production HTTP smoke checks passed for six document routes, three app assets and eighteen mascot images. A partial result produced during a tool restart was discarded; the complete run includes all eight test files. See FINAL-AUDIT.md for scope, history/security findings, presentation readiness, rubric estimate and manual tasks.

The refreshed seven-slide PDF was rendered and visually inspected, with 75 in-bounds text boxes and no reported text overlap. This PDF review is separate from the unavailable application browser checks. The safe production-browser attempt on port 4182 again returned “The browser access host is unavailable.” Actual app visual/responsive/touch/screen-reader/console/network checks remain unverified.

## Previous targeted UX verification

After the Home composition, fresh-entry navigation and recommendation-layout fixes: **264 tests passed, zero failed**, across seven files. All 235 baseline cases are preserved unchanged; `home-investigation.test.tsx` adds 29 regressions. `npm.cmd run lint` passes with zero warnings/errors and `npm.cmd run build` passes strict TypeScript/Vite compilation. The isolated development URL on port 5181 returns HTTP 200. A fresh browser request again failed with “The browser access host is unavailable”; rendered/responsive/touch/screen-reader/console checks remain unverified. No dependency changes or external deployment were made. See TARGETED-UX.md for scope and modified files.

The 29 focused tests exercise all six Home entry points in both locales, default scope/empty editor/sleepy state, reset exploration, stale/error clearing, preservation of the other analyzer, language, editing, result navigation and Methodology returns, actual recommendation text beneath a localized heading, selected-clue accessibility, reducer revision/isolation and modified/cancelled link clicks. Existing test cases/settings were not changed.

## Previous bilingual-polish results

| Check | Result |
| --- | --- |
| `npm.cmd run test` | **235 tests passed, zero failed**, across six files; 140 baseline + 95 localization regressions |
| Original `engine.test.tsx` | **72 passed**; unchanged |
| `workspace.test.ts` | **38 passed**: state mapping, snapshots, overlaps, filters, totals |
| `interface.test.tsx` | **23 passed**: React DOM interaction workflows in jsdom |
| `mascot-assets.test.ts` | **7 passed**: all supplied files, hashes, dimensions and derivative paths |
| `i18n.test.ts` | **68 passed**: catalog completeness, all 35 rule presentations, twelve examples, unchanged scores/evidence, coverage/actions, levels and dialogue |
| `bilingual-interface.test.tsx` | **27 passed**: default/toggle/persistence/storage-denial, cross-language input, preserved exploration/stale/scope state, pages and dialogue |
| `npm run lint` | **Passed**, zero warnings/errors |
| `npm run build` | **Passed**, strict TypeScript and production Vite build |
| `npm run docs:scoring` | Passed during the preceding refinement; executable rule data is unchanged in this polish |
| `npm run dev` | Starts successfully; this polish used isolated port 5180 |
| `npm run preview` | Starts successfully on isolated port 4180 during this polish |
| `node scripts/check-preview.mjs` | Passed: **6 document routes, 3 app assets, 18 mascot image paths** |
| Image conversion | All six PNG originals preserved; full WebP RGBA pixels match; responsive WebP pixels match the expected proportional resizes |
| Image inspection | All original poses and all six responsive derivatives visually inspected as local images |
| Real browser / responsive visual QA | **Unavailable / unverified** |
| Public deployment | **Not authorized, performed or verified** during refinement |

`npm.cmd audit --json` reports **zero vulnerabilities**. Package manifests/lockfile and all production dependencies are unchanged in this polish. The preceding refinement introduced React Testing Library and jsdom as development tools. No tests, TypeScript settings or lint rules were disabled or weakened. The existing unfiltered-count assertion was updated to require the new concise UI and still verify all nine findings. All 140 original test cases remain. A pending-state regression uses controlled timers without changing application timing or increasing the test timeout.

## What the tests establish

- Real engine results still cover benign/suspicious English and Indonesian input, validation, 30,000+ characters, the 100,000 limit, negation, compounds, category and overall caps, deterministic output, Unicode offsets and offline URLs.
- Sherpaw maps empty, input-present, actual pending, insufficient context, every real concern classification, stale and reset states. Repeated typing in the same state preserves the image element; image failures preserve dialogue and controls.
- The homepage offers both analyzer actions and keyboard-focusable phrase buttons. The educational preview is explicitly labelled as curated and renders no fake live score.
- Completed results replace the editor with a real overview, priority action and collapsed findings. Selecting a finding selects its source; selecting shared source evidence opens related findings. Pointer-equivalent DOM events and keyboard tab navigation are exercised.
- Filters retain category/severity behavior, expose an empty state, and reset appropriately when source navigation needs hidden findings. Edit keeps the previous snapshot; stale highlights remain attached to that original text. Reanalysis and Start fresh reset the intended state.
- Internal navigation to Methodology and back preserves the draft in page memory. No persistent history is added.
- English is the default. EN/ID switching updates document language/title without reanalysis or route changes. Only `trustlens.locale` is written to storage; reload clears case data. Invalid/denied storage remains usable.
- All 314 bilingual UI keys have both languages and matching interpolation parameters, including the contextual phishing methodology added in 1.1.0. Stable-ID coverage includes 38 rules with explanations/actions, 18 categories, nine coverage topics, four concern levels, eleven Sherpaw state entries and all twelve example titles.
- Both interface/input-language combinations work. Locale changes preserve scores, original text, evidence references/offsets, action IDs/priorities, current view, filters, active tab, scope, expanded finding and selected evidence. A stale original snapshot stays attached to its old text until the user analyzes again.
- Full-policy and partial-excerpt scope remain distinct; missing disclosure topics do not add points. Ordinary/protective observations remain separate from weighted concerns.
- The bank fixture's presentation totals are **131 raw → 129 after category caps → 100 final**, with combined signals counted once. The 55-point miniature and excerpt scope checks remain dynamic engine results.
- Malicious-looking HTML renders as literal text; original content contains no executable script/image/anchor elements. Unicode, long URLs, overlapping/repeated spans and long policies preserve every original character.
- Asset tests verify original PNG signatures, RGBA format, dimensions and SHA-256 hashes, plus local full/responsive WebP paths and recorded byte lengths.

The original text renderer's assertions and engine network-isolation tests remain intact. jsdom does not render browser layout or load images like a real browser. It cannot establish pixel geometry, actual touch behavior, screen-reader output, observed network traffic or visual contrast.

## Previous engine/helper coverage

The following measurements were recorded in the preceding 140-test refinement. Coverage was not rerun for this presentation-only polish; engine/helper source is unchanged. V8 scope remains `src/engines/**` and `src/utils/**`; components and i18n files are not included in these percentages. The new interface and adapter are exercised by the separate 95 regressions.

| Metric | Previous recorded run |
| --- | --- |
| Statements | 98.20% (273/278) |
| Branches | 89.25% (216/242) |
| Functions | 100% (65/65) |
| Lines | 98.38% (243/247) |

These metrics describe execution of selected code, **not detection accuracy, precision, recall, calibration or population-level evidence**. Fallback and conditional paths remain uncovered. The HTML report is generated in ignored `coverage/`.

## Source and accessibility review

Source inspection confirms safe React text rendering, no input logging/storage, no analytics/remote fonts, no analysis fetch/navigation and no new backend or AI dependency. Storage access is restricted to the language preference provider. Formal text labels identify severity/kinds; amber/blue-gray selection includes underlines, a check icon and pressed/current attributes. Native buttons implement hero/highlight interactions, ARIA controls expose accordions, and result tabs use arrow/Home/End navigation with a single active tab stop. Explicit focus navigation is covered in DOM tests. Motion is limited to subtle hover movement and respects `prefers-reduced-motion`.

Calculated contrast for the final evidence text/background pairs: concern **9.36:1**, selected concern **7.61:1**, informational **9.16:1**, selected informational **7.73:1**, actual-high-concern badge **5.69:1**. This checks opaque color values in source, **not rendered browser accessibility or WCAG conformance**. Static JSX inspection found only intentional proper names, language endonyms/codes and original curated message outside catalog calls.

## Environment and browser limit

Vite/esbuild still require the approved execution path because the Windows sandbox blocks config-loader parent-directory traversal. `npm.cmd` avoids PowerShell's npm script execution-policy restriction; system execution policy was not changed.

The final safe browser attempt requested a fresh in-app tab at `http://127.0.0.1:5180/`. It failed with **“The browser access host is unavailable.”** No unrelated Chrome window, account, private tab or browsing history was accessed. No browser-permission workaround was attempted. No UI screenshot, real viewport check, console inspection, touch test or completed screen-reader/DevTools network audit is claimed. All viewport checks below remain pending in both EN and ID, including longer Indonesian labels.

## Required real-browser matrix — all pending

| Viewport | Status / emphasis |
| --- | --- |
| 1440 × 900 | Unverified: hero balance, full overview, sticky source |
| 1366 × 768 | Unverified: compact editor and Analyze visibility |
| 1280 × 720 | Unverified: above-fold action and short-height layout |
| Approximately 1024px width | Unverified: panel widths and tab labels |
| Approximately 768px width | Unverified: stacked result workspace and source disclosure |
| 390px width | Unverified: touch targets and mobile source navigation |
| 375px width | Unverified: wrapping, controls and mascot proportions |
| 320px width | Unverified: narrow filters, long URLs and horizontal overflow |

Narrow-screen navigation is simulated with a media-query stub in DOM tests. This does **not** verify any of the viewport rows above.

## Manual QA checklist

- [ ] EN/ID at every viewport: hero scene, header/menu language switch, long headings/actions, tab wrapping, filters, footer and zero horizontal overflow; toggle before/after analysis and while stale.

- [ ] Home: both entry actions visible, six supplied poses correctly served, phrase buttons work by keyboard/pointer/touch; curated preview has no live score.
- [ ] At each viewport: check headline, navigation, mascot overlap, clipping, footer, wrapping, horizontal overflow and 200% text zoom.
- [ ] Initial editor: Analyze is visible without unnecessary desktop scrolling; examples, count, Clear and full/excerpt scope remain accessible.
- [ ] Scam flow: sleepy → investigating → actual high concern/alert; review score and priority action.
- [ ] Open a finding, reveal its original evidence, select an overlapping highlight, switch related findings and verify selection/focus in both directions.
- [ ] On mobile: Show text, View in original text and Return to finding work without troublesome nested scrolling.
- [ ] Check Evidence / Score breakdown / Recommended actions / Disclosure coverage tabs with keyboard arrows, Home/End and visible focus.
- [ ] Inspect category/overall reductions; combined contributions occur once; values match the actual input's result.
- [ ] Filters, empty-filter feedback and technical details work without changing the score.
- [ ] Edit text/scope, inspect the explicitly stale previous snapshot, reanalyze and Start fresh; verify all reset state.
- [ ] Privacy: full policy, excerpt, missing topics, unclear retention, ordinary collection/sharing and protective no-sale statements remain distinct.
- [ ] Test normal reminder, protective OTP warning, Indonesian job offer, short/empty/unsupported input, long policy, long URLs and Unicode.
- [ ] Test reduced motion, actual screen-reader descriptions, contrast and touch target sizes. Disable/interrupt image loading; controls and formal guidance must remain usable.
- [ ] DevTools: analysis produces no request containing submitted text, no analytics/storage or automatic URL visit; normal local asset requests are expected.
- [ ] Confirm no unexpected console errors and all image formats decode in the target browser.
- [ ] After owner-approved deployment: direct-open/refresh all routes; verify mascot MIME types, cache/security headers and 404 behavior. Local preview does not prove Vercel behavior.

## Reproduce

```sh
npm ci
npm run lint
npm run test
npm run test:coverage
npm run build
npm run preview
# Another terminal; pass a different printed URL if the preview port is occupied:
node scripts/check-preview.mjs http://127.0.0.1:4173
```

Optional asset regeneration: `python scripts/optimize-mascot.py` with Pillow available. This does not install a runtime image service. For asset measurements and character mapping, see SHERPAW.md; for a matching demo, see DEMO.md.
