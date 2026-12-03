# Verification record

Verified during implementation on **December 3, 2026** (client date), Windows, Node **24.14.1**, npm **11.11.0**. These are actual executed checks, not an accuracy evaluation. The app requires no credentials for analysis.

## Automated results

| Check | Result |
| --- | --- |
| `npm install` | Successful; lockfile committed. Use `npm.cmd` in restricted PowerShell. |
| `npm run lint` | Passed with zero errors and warnings after declaring the Node environment for the HTTP helper. |
| `npm run test` / `npm run test:coverage` | **72 tests passed** in the final regression suite. |
| `npm run build` | Passed: strict TypeScript and production Vite bundle. |
| `npm run dev` | Starts successfully at `http://127.0.0.1:5173/`. |
| `npm run preview` | Starts successfully at `http://127.0.0.1:4173/`. |
| `node scripts/check-preview.mjs` | Passed: six document paths and three local assets over HTTP. |
| `npm audit` | Zero vulnerabilities after upgrading Vitest and its coverage package to patched 5.1.2. |
| PDF presentation | Seven pages generated, text extracted, 71 text boxes within bounds, no text overlap; all seven rendered PNGs visually inspected. |
| Browser visual / interaction QA | **Not completed.** See environment limits below. |
| Public Vercel deployment | **Not performed or verified.** No deployment credentials were present. |

The preview smoke check covers `/`, `/scam`, `/privacy`, `/methodology`, `/about` and an unknown document route, along with the emitted JavaScript, CSS and icon. It confirms HTTP delivery, **not** React interaction, mobile layout, browser accessibility or actual Vercel rewrite/header behavior.

## Code coverage

V8 coverage is configured for `src/engines/**` and `src/utils/**`, not the full React UI. Recorded final regression run:

| Metric | Actual result |
| --- | --- |
| Statements | 98.52% (200/203) |
| Branches | 88.95% (161/181) |
| Functions | 100% (40/40) |
| Lines | 98.89% (179/181) |

These are code execution metrics from a small fixture suite. They are **not detection accuracy, recall, precision, a false-positive rate or population evidence**. Uncovered branches include fallback/conditional paths in context mapping, compounds, URL evidence limits and overlap handling. HTML coverage is generated under ignored `coverage/`.

## Regression scope

`src/tests/engine.test.tsx` contains realistic fixtures and targeted edge cases:

- Empty and whitespace-only input; short context; unsupported language; unrelated policy input.
- More than 30,000 characters; exact 100,000-character maximum; oversized input rejection.
- Benign English and Indonesian reminders, suspicious English bank/prize/marketplace messages and an Indonesian job offer.
- Urgency, credential and identity requests, explicit authority claims, remote access, secrecy and unusual payments.
- Compounds, proximity limits, duplicate rule prevention, real category-cap allocation and overall cap of 100.
- Deterministic full output, deduplicated actions and stable priority ordering.
- Protective English/Indonesian OTP warnings, ordinary payments and a positive request after negation.
- Privacy advertising, sale, third-party service providers, tracking, retention, control restrictions, protective wording and international processing.
- “We do not sell your data,” Indonesian no-sale wording and promises not to change a policy without notice.
- Full-policy versus excerpt handling, missing disclosures with zero fabricated evidence and unchanged concern scoring across scope.
- Exact evidence offsets for every demo, fullwidth characters, ligatures, emoji, curly apostrophes and newlines.
- Overlap merging, invalid-span rejection and server-rendered HTML escaping with malicious script/image text.
- URL parsing without network requests, shorteners, numeric hosts including bare IPv6, punycode, embedded usernames, sentence punctuation, balanced paths and outer wrappers, www forms, malformed URLs and link caps.

The URL test stubs `fetch` to throw if called. Source inspection confirms no network/navigation API is present in the engine. The rendering test exercises real React text-node output; it does not claim browser execution of a full UI test.

## Discovered issues that were fixed

1. A bank authority claim in the preceding sentence was missed because request context was limited to one clause. Authority rules now use a bounded nearby request window.
2. A greedy credential pattern could consume a second, positive request after a negated first request. Credential gaps now stop at the first eligible secret term.
3. www-prefixed shorteners were parsed but did not match the known shortener list. Host canonicalization now ignores that prefix.
4. A promise not to make unannounced policy changes could trigger the positive change rule. That rule now uses the negation check, with English/Indonesian regressions.
5. Sentence punctuation trimming could remove the closing bracket of a bare IPv6 host. Linear bracket balancing now preserves valid hosts and balanced paths while removing unmatched outer wrappers.

No tests were disabled and no TypeScript or lint rules were weakened to pass checks.

## Environment limits

The initial Windows sandbox prevented esbuild from traversing parent directories during config loading and blocked registry access. Dependency installation and Vite/Vitest checks succeeded through the approved execution path. This is an environment permission issue, not an instruction to change system execution policy. `npm.cmd` avoids the blocked PowerShell npm script.

The browser access host was unavailable. A native Chrome connection was rejected by automatic permission review because the selected pre-existing window contained unrelated private content. A fresh direct local-app tab could not open because the browser host remained unavailable. No private browsing content was read. **No desktop/mobile screenshot, real browser interaction, DevTools network observation or completed browser accessibility audit is claimed.**

## Manual browser checklist (owner)

Use a current browser at 1440×900, 768×1024 and 390×844; additionally check 320px width and 200% text zoom.

- [ ] Home has clear entry actions and no horizontal overflow.
- [ ] Main navigation and mobile menu work; active routes are visible. Unknown routes show the 404 page.
- [ ] Empty input announces validation. Short/unsupported input gets no numeric score.
- [ ] All twelve examples load the right text; privacy excerpts select excerpt mode.
- [ ] Analyze produces real evidence and updates when text changes; stale-result notice appears before rerunning.
- [ ] Clear and Start fresh remove input/result state. Route changes and reload clear text.
- [ ] Category and severity filters work and show useful empty states.
- [ ] Evidence/original/coverage tabs work by mouse and arrow/Home/End keys; focus is visible.
- [ ] Highlights contain exact text and safely merge overlapping spans. Analyzed URLs are not clickable.
- [ ] Full/excerpt coverage messages explain absence accurately, without extra missing-topic points.
- [ ] Results are announced and receive focus after analysis. Check screen-reader order and contrast.
- [ ] The mobile layout is a usable single column; filters and long evidence fit the viewport.
- [ ] Input of 30,000+ characters remains responsive; the 100,000 limit is visible.
- [ ] In DevTools Network, analysis causes no request containing submitted text. Initial asset requests are expected.
- [ ] No local/session storage, cookies, analytics or remote fonts appear from app code.
- [ ] Production: directly open/refresh nested URLs and verify CSP, referrer and content-type headers.

## Reproduce

```sh
npm ci
npm run lint
npm run test
npm run test:coverage
npm run build
npm run preview
# In another terminal:
node scripts/check-preview.mjs
```

Optional PDF authoring requires Python with reportlab, pymupdf and pypdf, independently of the web app. Run `python scripts/create-presentation.py`; PNGs and the layout report go to ignored `tmp/pdfs/`. Team facts can be supplied with `--team` and `--contributions`. The delivered PDF was generated from this script and visually checked.
