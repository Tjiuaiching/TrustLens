# Architecture

## Application and routing

React 19, Vite, strict TypeScript and React Router build a static single-page app. `main.tsx` defines five routes and a 404. `AppLayout` supplies navigation and a skip link. Each analyzer route gets a distinct React key so moving between modules clears its local state.

`Analyzer` owns input, scope, selected example, feedback and result state. Both modules use one coherent form and the same `Results` component. The result explorer presents score, capped category contributions, evidence filters, original-text highlights, disclosure coverage and prioritized actions. Findings render independently of input edits, with a stale-result notice until reanalysis. The input yields one animation frame before synchronous analysis to expose accessible feedback without adding a fake timed delay.

`Home` starts with the task, two tool entry points and an explicitly illustrative fictional message. The methodology page reads active categories, rules and compound definitions directly from the engine registries to prevent documentation drift.

## Pure analysis flow

1. Validate empty, maximum, minimum and word count. Recognize a small English/Indonesian vocabulary; return an unscored context/language state when insufficient.
2. Normalize each Unicode code point with NFKC, case folding, smart apostrophe and whitespace conversion. Map every normalized code unit to an original UTF-16 start and end.
3. Match all applicable rules. Basic clause context and negative prefixes suppress obvious protective wording. Authority claims additionally require a request within a 180-character normalized window.
4. Extract up to three unique original spans per rule; one rule creates one observation regardless of repetition.
5. For messages, parse URL structure using `URL` without network operations and append unique compound findings supported by nearby source findings.
6. For policies, check nine disclosure topics separately. Missing topics produce no scored finding and no fabricated evidence.
7. Allocate rule weights in stable registry order within category caps. Clamp the category sum to 100. Assemble deduplicated, priority-sorted actions.
8. Return an immutable-by-convention plain typed result with engine version 1.0.0. No timestamps, randomness or external state affect results.

`scoreFindings` intentionally allocates `appliedWeight` on freshly created findings before returning them. It never mutates input text or the shared rule registry. Fresh regex instances prevent persistent `lastIndex` state between analyses. The exact same input, scope, mode and engine version produce the same result.

## Contracts

`src/types/analysis.ts` defines AnalysisInput, AnalysisResult, AnalysisMode, RiskRule, RiskIndicator, Evidence, RiskCategory, AnalysisCoverage and RecommendedAction. An evidence end is exclusive; JavaScript `originalText.slice(start,end)` reconstructs its text. Invalid/unscored states have `score: null`; they cannot be confused with zero concern.

Kinds distinguish scam indicators, privacy concerns, ordinary disclosed practices, protective statements and compound findings. Missing disclosures are coverage records, not risk findings. Zero-weight observations remain visible but do not affect scoring. Weight-positive actions drive the prioritized summary; informational findings retain their own suggested review actions.

## Safe rendering

All input and evidence are React children or textarea values. No user content becomes HTML, script, URL navigation or a CSS property. `highlightSegments` validates evidence against the original text, merges intersecting/adjacent ranges, and emits each original character once. Long text wraps and the original view scrolls within a bounded pane. Filters do not change the score.

## Privacy boundary

The engine and UI do not import a networking client. There is no fetch, DNS lookup, URL navigation, storage API, logging of input, remote font, tracking pixel or AI dependency. Text remains in component memory. Clear, route changes and reload remove it from app state; no secure-memory-erasure claim is made.

The hosting provider serves static assets and may process connection metadata. That is outside the analysis boundary. Production headers block script network connections, prevent framing, restrict sensitive browser capabilities and omit referrers. Deliberately selected methodology sources navigate to official external guidance; analyzed links always remain plain text.

## Design decisions and limits

- Custom CSS uses two ordered cascade layers so responsive typography and layouts consistently override base rules.
- SVG/CSS identity and illustration require no external asset requests.
- Category caps bound repeated/multiple indicators; they do not statistically calibrate risk.
- Full and excerpt policy scope share scoring; only coverage framing and advice differ.
- No history, comparison, OCR, backend, accounts or model service is included.
- Regex heuristics and a vocabulary language gate trade broad semantic understanding for inspection, reproducibility and offline operation. See SCORING.md for exact weights and TESTING.md for the evaluation's limits.

## Deployment

Vite outputs `dist/`; React Router handles client-side navigation. Vercel rewrites document routes to `index.html` while excluding assets and the icon. No runtime environment variables or server functions are needed. Public deployment requires the owner’s repository and Vercel access; it has not been performed here.
