# Refinement verification record

Date: **December 4, 2026** (client date). Windows, Node 24.14.1, npm 11.11.0. The original 72-test suite passed before changes and remains byte-for-byte unchanged. Engine, rule, type and bundled-example source files are unchanged. This report separates executed checks from unverified browser behavior.

## Actual automated results

| Check | Result |
| --- | --- |
| `npm run test` with coverage | **140 tests passed, zero failed**, across four files |
| Original `engine.test.tsx` | **72 passed**; unchanged |
| `workspace.test.ts` | **38 passed**: state mapping, snapshots, overlaps, filters, totals |
| `interface.test.tsx` | **23 passed**: React DOM interaction workflows in jsdom |
| `mascot-assets.test.ts` | **7 passed**: all supplied files, hashes, dimensions and derivative paths |
| `npm run lint` | **Passed**, zero warnings/errors |
| `npm run build` | **Passed**, strict TypeScript and production Vite build |
| `npm run docs:scoring` | Passed; rule tables and example totals generated from executable data |
| `npm run dev` | Starts successfully; this refinement's isolated server selected port 5174 because 5173 was already occupied |
| `npm run preview` | Starts successfully on port 4173 |
| `node scripts/check-preview.mjs` | Passed: **6 document routes, 3 app assets, 18 mascot image paths** |
| Image conversion | All six PNG originals preserved; full WebP RGBA pixels match; responsive WebP pixels match the expected proportional resizes |
| Image inspection | All original poses and all six responsive derivatives visually inspected as local images |
| Real browser / responsive visual QA | **Unavailable / unverified** |
| Public deployment | **Not authorized, performed or verified** during refinement |

The final dependency audit is recorded in DELIVERY.md. Two development-only tools were added: React Testing Library and jsdom. Production dependencies did not change. No tests, TypeScript settings or lint rules were disabled or weakened. An unsupported test-query option was corrected; a pending-state regression uses controlled test timers without changing application timing or increasing the test timeout.

## What the tests establish

- Real engine results still cover benign/suspicious English and Indonesian input, validation, 30,000+ characters, the 100,000 limit, negation, compounds, category and overall caps, deterministic output, Unicode offsets and offline URLs.
- Sherpaw maps empty, input-present, actual pending, insufficient context, every real concern classification, stale and reset states. Repeated typing in the same state preserves the image element; image failures preserve dialogue and controls.
- The homepage offers both analyzer actions and keyboard-focusable phrase buttons. The educational preview is explicitly labelled as curated and renders no fake live score.
- Completed results replace the editor with a real overview, priority action and collapsed findings. Selecting a finding selects its source; selecting shared source evidence opens related findings. Pointer-equivalent DOM events and keyboard tab navigation are exercised.
- Filters retain category/severity behavior, expose an empty state, and reset appropriately when source navigation needs hidden findings. Edit keeps the previous snapshot; stale highlights remain attached to that original text. Reanalysis and Start fresh reset the intended state.
- Internal navigation to Methodology and back preserves the draft in page memory. No persistent history is added.
- Full-policy and partial-excerpt scope remain distinct; missing disclosure topics do not add points. Ordinary/protective observations remain separate from weighted concerns.
- The bank fixture's presentation totals are **131 raw → 129 after category caps → 100 final**, with combined signals counted once. The 55-point miniature and excerpt scope checks remain dynamic engine results.
- Malicious-looking HTML renders as literal text; original content contains no executable script/image/anchor elements. Unicode, long URLs, overlapping/repeated spans and long policies preserve every original character.
- Asset tests verify original PNG signatures, RGBA format, dimensions and SHA-256 hashes, plus local full/responsive WebP paths and recorded byte lengths.

The original text renderer's assertions and engine network-isolation tests remain intact. jsdom does not render browser layout or load images like a real browser. It cannot establish pixel geometry, actual touch behavior, screen-reader output, observed network traffic or visual contrast.

## Measured code coverage

V8 scope remains `src/engines/**` and `src/utils/**`; component files are not included in these percentages. The new React components are exercised by the separate DOM tests.

| Metric | Actual final run |
| --- | --- |
| Statements | 98.20% (273/278) |
| Branches | 89.25% (216/242) |
| Functions | 100% (65/65) |
| Lines | 98.38% (243/247) |

These metrics describe execution of selected code, **not detection accuracy, precision, recall, calibration or population-level evidence**. Fallback and conditional paths remain uncovered. The HTML report is generated in ignored `coverage/`.

## Source and accessibility review

Source inspection confirms safe React text rendering, no input logging, no storage API, no analytics/remote fonts, no analysis fetch/navigation and no new backend or AI dependency. Formal text labels identify severity and observation kinds; color is supplementary. Native buttons implement hero/highlight interactions, ARIA controls expose accordions, and result tabs use arrow/Home/End navigation with a single active tab stop. Explicit focus navigation is covered in DOM tests. Motion is limited to subtle hover movement and respects `prefers-reduced-motion`.

Key opaque text/background pairs were calculated from the CSS palette (body, muted text, primary button, caution, high concern, mascot speech, selected hero clue, selected evidence and textarea placeholder). The selected clue color and placeholder were refined for readability. This is a source-level palette check, **not a completed browser accessibility or WCAG conformance audit**.

## Environment and browser limit

Vite/esbuild still require the approved execution path because the Windows sandbox blocks config-loader parent-directory traversal. `npm.cmd` avoids PowerShell's npm script execution-policy restriction; system execution policy was not changed.

The safe browser attempt opened only a new in-app tab at the refinement server URL. It failed with **“The browser access host is unavailable.”** No unrelated Chrome window, account, private tab or browsing history was accessed. No browser-permission workaround was attempted. No UI screenshot, real viewport check, console inspection, touch test or completed screen-reader/DevTools network audit is claimed.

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
