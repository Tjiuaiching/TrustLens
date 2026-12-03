# Architecture

## Application and routing

React 19, Vite, strict TypeScript and React Router build a static single-page app. `main.tsx` defines five routes and a 404. `AppLayout` supplies navigation, a skip link and a reducer-backed in-memory case for each analysis mode through outlet context. Moving to Methodology and returning does not lose a draft or completed analysis. Nothing is written to persistent browser storage.

`AnalyzerInput` provides a compact editor with the existing 100,000-character limit, examples and full/excerpt options. `Analyzer` coordinates that editor with a completed investigation view. `AnalysisOverview` spans the page and includes the actual score, level, priority action, edit/reset controls and a small companion. `Results` arranges the immutable original text alongside Evidence, Score breakdown, Recommended actions and (for privacy) Disclosure coverage tabs. Only a selected finding expands; technical details are a second disclosure.

Editing preserves the result snapshot and existing evidence/filter state. `isStale` compares current text and scope with the snapshot; old highlights always use `result.originalText`, never the edited draft. Reanalysis increments a revision and resets selection, filters and tabs. Start fresh resets text, result, example, scope and mascot state for that mode. The existing one-animation-frame yield remains, with no artificial delay; reset/edit controls are disabled while analysis is pending. Inactive views do not render extra mascot images.

`Home` preserves the two-column editorial hero and task entry actions. Three native buttons in a fictional, explicitly curated message reveal educational explanations. No hero score is fabricated. The methodology page still reads active categories, rules and compound definitions directly from the registries.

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

All input and evidence are React children or textarea values. No user content becomes HTML, script, URL navigation or a CSS property. The original `highlightSegments` helper and its tests remain unchanged. The new `evidenceSegments` helper validates original slices and partitions text at evidence boundaries, retaining every related finding ID for overlap. It emits each original character once, including Unicode, line breaks and long URLs. Native highlight buttons select related findings; finding controls select and reveal corresponding text. Analyzed URLs never become executable links. Filters change presentation only.

Desktop source text has a bounded scroll area inside a sticky panel. At widths up to 900px, the panel is a disclosure and its text flows in the page without a nested scroll area. Explicit View in original text / Return to finding controls manage focus and navigation on narrow screens. Tabs implement arrow/Home/End navigation and a single active tab stop; accordions use expanded/controls relationships. DOM tests exercise these contracts without claiming browser layout verification.

## Mascot and score presentation

`mascotState` maps actual engine level labels from `LEVELS` to ten UI states and six supplied poses. It does not duplicate score thresholds or add analysis rules. Speech is supplementary and does not create a live announcement on every keypress. A fixed illustration frame, contain sizing, responsive image sources, PNG fallback and an image-failure fallback preserve usability. CSS hover movement is subtle and disabled with reduced motion. See SHERPAW.md for asset verification.

`scoringTotals` sums already capped category scores, including combined signals once. It also exposes raw category weights and the reductions from category/overall caps. Final scores come directly from the result. Categories, weights, thresholds, engine code and version 1.0.0 are unchanged.

## Privacy boundary

The engine and UI do not import a networking client. There is no fetch, DNS lookup, analyzed-URL navigation, storage API, logging of input, remote font, tracking pixel or AI dependency. Text remains in React memory until the current case is cleared or the page reloads/closes. Internal navigation preserves that case; no history database or persistent session is added. No secure-memory-erasure claim is made.

The hosting provider serves static assets and may process connection metadata. That is outside the analysis boundary. Production headers block script network connections, prevent framing, restrict sensitive browser capabilities and omit referrers. Deliberately selected methodology sources navigate to official external guidance; analyzed links always remain plain text.

## Design decisions and limits

- Custom CSS retains the original base/responsive layers and tokens; a final refinement layer defines the new workspace and warm mascot accents.
- The original SVG identity and supplied local mascot files require no external font or image hosts.
- Category caps bound repeated/multiple indicators; they do not statistically calibrate risk.
- Full and excerpt policy scope share scoring; only coverage framing and advice differ.
- No history, comparison, OCR, backend, accounts or model service is included.
- Regex heuristics and a vocabulary language gate trade broad semantic understanding for inspection, reproducibility and offline operation. See SCORING.md for exact weights and TESTING.md for the evaluation's limits.

## Deployment

Vite outputs `dist/`; React Router handles client-side navigation. Vercel rewrites document routes to `index.html` while excluding assets, mascot paths and the icon. A one-day public cache header is configured for non-sensitive mascot assets. No environment variables or server functions are needed. No publication or deployment is authorized or performed in this refinement. Local preview checks verify asset bytes and MIME types, not actual Vercel header behavior.
