# TrustLens



**Understand before you trust.**

A browser-only utility for understanding suspicious messages and privacy policies before making a digital trust decision. Built for UREEKA General Member Recruitment: **Building Resilience in an Uncertain World / Trusted & Secure Digital Society**.

TrustLens turns unstructured English and Indonesian text into bounded heuristic scores, exact evidence, readable explanations and practical next actions. It runs without accounts, servers, API keys or generative AI.

## The problem and approach

Students and everyday internet users encounter messages that pressure them to act and policies that are difficult to interpret. Both create information asymmetry. TrustLens offers an inspectable second reading: it explains the specific wording behind each finding while keeping the final decision with the user.

This is an implemented MVP, with original heuristic rules. It does not authenticate a sender, guarantee safety, visit links, give legal advice or determine regulatory compliance. No accuracy percentage or scientifically validated scoring claim is made.

## Features

- **Scam analyzer:** contextual pressure, threats, secret/identity requests, advance fees, rewards, unusual payments, authority claims, isolation, remote access, offline URL structure and four compound rules.
- **Privacy analyzer:** concerning clauses, ordinary disclosed practices and protective wording. Nine disclosure checks are separate from the concern score. Full-policy and excerpt modes explain missing-context limits.
- **Bilingual interface:** English by default, with an immediate EN / ID switch. All controls, rule explanations, recommendations, coverage, Sherpaw dialogue, Methodology and About are localized. Input language is independent of the interface; switching preserves the current case without reanalysis.
- **Investigation workspace:** full-width overview and priority action, original text alongside tabbed evidence, score breakdown, recommended actions and privacy disclosure coverage. Input editing is a separate view rather than a permanently empty left column.
- **Interactive evidence:** selecting a finding reveals its source; selecting a highlight opens all related observations, including overlaps. Findings start collapsed, category/severity filters remain available, and technical weights/offsets are progressively disclosed.
- **Transparent totals:** category contributions and caps, combined signals counted once, total before the overall cap and the actual final score.
- **Sherpaw:** six supplied detective-dog illustrations follow actual input, context, concern, reset and stale states. Responsive local WebP derivatives preserve transparent artwork; original PNGs are included.
- **Five pages:** home, scam analyzer, privacy analyzer, methodology, about/privacy; plus a useful 404.
- **Twelve fictional examples:** six per analyzer, including Indonesian texts and benign counterexamples.
- **Privacy:** text and evidence live only in page memory. Only the EN/ID preference is stored in `localStorage` under `trustlens.locale`. No input storage, analysis uploads, analytics, external fonts, AI calls or URL navigation during analysis.
- Responsive layouts, visible focus states, native interactive highlights, keyboard tabs, reduced-motion support, accessible validation and announced analysis feedback. Browser visual QA is explicitly unverified; see TESTING.md.

## Run locally

Requires **Node.js 22.12 or later** and npm. Node 24.14.1 was used for verification.

```sh
cd trustlens
npm install
npm run dev
```

Open the URL Vite prints (normally `http://127.0.0.1:5173`). If your shell is already inside this project, omit `cd trustlens`. In Windows PowerShell with script execution disabled, use **`npm.cmd`** in place of `npm`; no execution-policy change is necessary.

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies from the lockfile-compatible manifest |
| `npm ci` | Reproduce the committed lockfile |
| `npm run dev` | Start Vite development server |
| `npm run lint` | ESLint, with zero warnings allowed |
| `npm run test` | Run Vitest once; exits when complete |
| `npm run test:watch` | Interactive test runner |
| `npm run test:coverage` | V8 coverage report under `coverage/` |
| `npm run build` | Strict TypeScript check and production Vite build |
| `npm run preview` | Serve `dist/` locally for final inspection |
| `npm run docs:scoring` | Regenerate the scoring reference from executable rules |

No environment variables are needed. Production dependencies are React, React DOM, React Router and Lucide React; styling is custom CSS.

## Architecture

```mermaid
flowchart LR
  U[User text or fictional example] --> UI[React analyzer workspace]
  UI --> V[Input and language validation]
  V --> N[Unicode normalization + original offset map]
  N --> S[Scam rules + offline URL parsing]
  N --> P[Privacy clause rules]
  N --> D[Independent disclosure coverage]
  S --> C[Contextual compound findings]
  C --> W[Unique rule weights + category caps]
  P --> W
  W --> R[Typed deterministic result]
  D --> R
  R --> E[Evidence + score + next actions]
  E --> UI
```

Every node above runs in the browser. Static hosting supplies only the application files. The pure engine can be imported and tested without React.

```text
src/
  components/       Input, overview, interactive original text, findings, result sections, Sherpaw, logo
  pages/            Home, Analyzer, Methodology, About, NotFound
  layouts/          Shared navigation and footer
  i18n/             Typed EN/ID catalog, language provider and result presentation adapter
  engines/
    shared/         Normalization, offsets, matching and negation
    scam/           Offline URL analysis and compound rules
    privacy/        Independent disclosure coverage
    analyze.ts      Validation, deterministic orchestration and scoring
  rules/            Typed rule registry, categories and caps
  types/            Analysis contracts
  data/             Fictional English and Indonesian examples
  utils/            Evidence segmentation, presentation totals, case state and mascot mapping
  styles/           Custom CSS and responsive cascade layer
  tests/            Engine, evidence, rendering and privacy regressions
scripts/            Generated scoring docs and PDF presentation source
docs/               Architecture, scoring, testing, demo and presentation notes
public/mascot/      Six original PNGs, lossless WebP copies and responsive derivatives
output/pdf/         Existing seven-slide presentation (refresh live-demo guidance before submission)
```

## Scoring

```text
score = min(100, sum(min(category cap, sum(unique matched rule weights))))
```

The combined-signal category is capped at 40. Repetition never increases a rule's contribution. Zero-point policy observations never subtract points. Every finding shows its base weight and the contribution remaining after the category cap.

Levels: 0–19 few indicators detected; 20–39 some concerns; 40–69 elevated concern; 70–100 high concern. These are original prototype thresholds, not validated risk probabilities.

`Please send your OTP immediately.` yields urgency 12 + secret request 28 + compound 15 = **55**, elevated concern. A benign reminder and the protective OTP example yield zero weighted points, accompanied by a clear limitation that zero does not establish safety.

See [every active weight and cap](docs/SCORING.md), [architecture details](docs/ARCHITECTURE.md), [bilingual behavior](docs/BILINGUAL.md) and [verification evidence](docs/TESTING.md).

## Testing and demo

```sh
npm run lint
npm run test
npm run build
```

Fixtures cover empty and short inputs, 30,000+ characters, language/context gates, benign/suspicious English and Indonesian messages, negation, compounds, caps, determinism, exact Unicode offsets, overlapping highlights, safe HTML rendering, privacy disclosure scope and offline URLs. Tests are bounded regression fixtures, not a population evaluation or an accuracy estimate.



## Deploy to Vercel

1. Create a GitHub repository and push **this directory's contents** after reviewing them. If importing a repository that contains the enclosing `trustlens/` folder, set Vercel's Root Directory to `trustlens`.
2. In Vercel, choose **Add New → Project**, import that repository, and select the **Vite** preset.
3. Use install command `npm ci`, build command `npm run build`, output directory `dist`, and a supported Node version of at least 22.12. Add no environment variables.
4. Deploy. Open the returned public URL, then directly open and refresh `/scam`, `/privacy`, `/methodology` and `/about`.
5. Test both analyzers and a mobile viewport before submitting the URL.

Alternatively, from this folder with an authenticated Vercel CLI: `npx vercel`, then `npx vercel --prod`. The owner must review login/linking prompts. No deployment was performed or claimed during implementation.

`vercel.json` supplies SPA rewrites and security headers. Production `connect-src 'none'` prevents script-initiated network connections; static script/style/image requests still load from the same origin. Host-level page/asset logs may contain ordinary connection metadata, but submitted text is neither placed in URLs nor transmitted.

Windows note: Git may report different sandbox/interactive file ownership. [SUBMISSION.md](docs/SUBMISSION.md) explains a per-command trust option scoped to this known project; no global Git safety setting was changed.

## Privacy boundaries

- There is no backend, authentication, remote database, tracking script, input storage or service worker. Browser storage holds only the EN/ID preference.
- Analysis receives a string and returns data. It does not use fetch, XMLHttpRequest, sockets, navigation or DNS.
- Input and evidence render as React text nodes. No raw HTML injection is used.
- Source links on the methodology page open official guidance only after a deliberate click and use `noreferrer`.
- Home analyzer buttons, secondary entries and header analyzer links clicked from Home start a fresh investigation for their target mode, with empty input, default scope and sleepy Sherpaw. The other analyzer and language preference are preserved. Other navigation, including visiting Methodology and returning, retains the current case in memory. Clear/start-fresh also clears the current mode. Reload or closing the page removes all in-memory cases; only EN/ID persists. This is not secure memory erasure.
- Do not paste live secrets. The static host still receives ordinary asset requests.

## Known limitations

Basic regex context can miss obfuscation, slang, complex negation, quoted reports, indirect requests, unfamiliar organization phrasing and mixed-language dependencies. The small vocabulary-based language gate can reject valid English or Indonesian. URL analysis is lexical and supports visible http(s)/www links, not all possible link representations. Privacy coverage detects related wording rather than its completeness or legal adequacy; safeguards, real implementation and compliance are not verified. Input is capped at 100,000 UTF-16 characters, with a minimum of 20 characters and four words. Either interface language can explain English or Indonesian input.

Browser visual and responsive QA remain unverified in this environment; see the explicit manual checklist. DOM interaction tests verify the new user flows but do not measure layout or real browser behavior. Optional history, comparison and report export remain outside the MVP. The supplied presentation is unchanged; slides 3–5 and their notes should be refreshed for the bilingual interface, unified hero, evidence colors and presentation adapter after browser QA. No replacement screenshots were fabricated.

See [Sherpaw assets and state mapping](docs/SHERPAW.md) and the [current delivery report](docs/DELIVERY.md) for refinement details. Regenerating image derivatives is optional and requires Pillow for `python scripts/optimize-mascot.py`; it is not a production dependency.

## Conceptual references

- [FTC: How to avoid a scam](https://consumer.ftc.gov/articles/how-avoid-scam) — general scam patterns and independent verification.
- [FTC: Recognize and avoid phishing scams](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams) — suspicious requests and phishing guidance.
- [ICO: What privacy information should we provide?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/) — disclosure concepts such as recipients, retention and rights.

These organizations do not endorse TrustLens or validate its weights. Numerical scoring, caps, compounds and engineering decisions are original prototype choices. Reference links and content availability were checked during development; they can change.

## Next improvements

Broader labeled English/Indonesian evaluation with error analysis; better handling of quotation and clause-level negation; independent accessibility review. The complete EN/ID interface is already implemented. Any future feature must preserve the no-upload boundary.

Sherpaw mascot illustrations were created using ChatGPT Image Generation specifically for TrustLens.

Read the [final delivery report](docs/DELIVERY.md) for implementation and verification status. For submission, use [docs/SUBMISSION.md](docs/SUBMISSION.md). No team identity, user study, reach statistic or member contribution has been invented.

Latest verification: **394 tests passed across eleven files** (`npm.cmd run test -- --maxWorkers=1`), strict lint/build passed, npm audit reported zero vulnerabilities, and production route/asset checks passed. Engine **1.2.0** separates language/relevance/context checks and expands EN/ID detection with unchanged numerical weights, caps and thresholds. All 15 owner development fixtures complete; a separately frozen 32-case agent-authored evaluation accepted 30 and rejected two, while **missing seven concepts across six cases**. The missed indirect advertising clause scored zero. See [EVALUATION.md](docs/EVALUATION.md) for all outcomes, root causes and limits; regression success is not real-world accuracy. Browser visual/touch/screen-reader checks remain unverified.

## Evaluation and future work

[Evaluation protocol and data](evaluation/README.md) preserve the exact owner cases, baseline snapshots, frozen holdout and source hashes. The original 35 IDs remain; S12, P17 and P18 are zero-point additions (38 observations total). Reported requests retain excluded base weights and contextual recommendations. Zero results use a neutral heading/mascot and never establish safety. Full EN/ID coverage now includes 314 UI keys.

The app remains deterministic and rule-based. AI-assisted development is distinct from AI inference in the product. Optional local semantic models and screenshot OCR are **future options only** in [FUTURE-ARCHITECTURE.md](docs/FUTURE-ARCHITECTURE.md); no model, backend or OCR was added.
