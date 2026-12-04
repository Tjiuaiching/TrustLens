# Architecture

## Application and routing

React 19, Vite, strict TypeScript and React Router build a static single-page app. `main.tsx` defines five routes and a 404. `AppLayout` supplies navigation, a skip link and a reducer-backed in-memory case for each analysis mode through outlet context. Moving to Methodology and returning does not lose a draft or completed analysis. Only the interface language is written to persistent browser storage; inputs, results and evidence are not.

`AnalyzerInput` provides a compact editor with the existing 100,000-character limit, examples and full/excerpt options. `Analyzer` coordinates that editor with a completed investigation view. `AnalysisOverview` spans the page and includes the actual score, level, priority action, edit/reset controls and a small companion. `Results` arranges the immutable original text alongside Evidence, Score breakdown, Recommended actions and (for privacy) Disclosure coverage tabs. Only a selected finding expands; technical details are a second disclosure.

Editing preserves the result snapshot and existing evidence/filter state. `isStale` compares current text and scope with the snapshot; old highlights always use `result.originalText`, never the edited draft. Reanalysis increments a revision and resets selection, filters and tabs. Start fresh resets text, result, example, scope and mascot state for that mode. The existing one-animation-frame yield remains, with no artificial delay; reset/edit controls are disabled while analysis is pending. Inactive views do not render extra mascot images.

`Home` preserves the two-column editorial hero and task entry actions. The message spans the artwork width, above a reserved lower band overlapped by foreground Sherpaw. A speech-style clue note sits beside him, over a subtle cream motif; there is no enclosing rectangular card. Three native buttons reveal localized explanations and switch the companion from investigating to suspicious or alert. No hero score is fabricated. The methodology page still reads active categories, rules and compound definitions directly from the registries.

Home's four analyzer links and the two header analyzer links clicked while on Home explicitly dispatch `start` before ordinary same-tab navigation. `startInvestigation` respects modified/cancelled clicks. The reducer creates a default target session with a new revision and `wasReset: false`, so Sherpaw starts in the initial sleepy state. Other modes retain their session object. The new route mounts its empty editor, clearing local validation/exploration state; no unconditional mount effect or language-dependent reset is involved. Header links outside Home and Methodology returns retain the existing draft/result. The manual Clear / Start fresh action keeps its existing next-case dialogue through `wasReset: true`.

Both analyzers render the actual first recommendation below an `h3`, with an 8px bottom margin and full-width wrapping. The former 70px label column no longer controls the layout.

## Interface localization

`LanguageProvider` wraps the router without remounting routes or sessions. English is the default; validated `trustlens.locale` values `en`/`id` restore the preference. Switching updates the context, `document.lang`, document title and visible copy immediately. Storage failures leave the switch usable in memory. Language changes do not call the engine, change input-language detection or alter view/selection/filter/scope state.

The typed static catalog in `src/i18n/messages.ts` and `documents.ts` requires both languages for each key and validates interpolation parameters at runtime. `rules.ts` covers every active rule ID, category and coverage topic. `presentation.ts` copies display strings around the raw immutable result; it preserves numeric contributions, action priority/IDs, evidence objects, original text and UTF-16 offsets. Shared action IDs resolve to the same last weighted rule used by the engine. The mascot classifier always receives the raw engine classification. See BILINGUAL.md for exact coverage and intentionally original content.

## Pure analysis flow

1. Validate empty, maximum, meaningful word diversity and minimum context. Usually require 20 characters/four words; recognizable supported short text can use 12 characters/three distinct words. Language hints exclude URLs/email addresses and do not stop supported-rule evaluation. Unknown recognizable fragments receive a partial-analysis flag; unsupported input is unscored. Privacy relevance independently checks data handling, recipients, permissions, processing and content rights without requiring a policy introduction.
2. Normalize each Unicode code point with NFKC, case folding, smart apostrophe and whitespace conversion. Map every normalized code unit to an original UTF-16 start and end.
3. Match all applicable rules. Basic clause context and negative prefixes suppress obvious protective wording. Existing explicit authority claims require a request within a 180-character normalized window. Bare technical-support roles require security-scare, verification and supplied-URL context within 600 normalized characters on each side, or a sensitive action in the existing 180-character window. New security-pressure and verification-link checks also use bounded 600-character context across paragraphs; verification directed through an official app is excluded unless its clause also directs link use.
4. Extract up to three unique original spans per rule; one rule creates one observation regardless of repetition.
5. For messages, parse URL structure using `URL` without network operations. Convert locally attributed narrative/educational evidence to zero-point reported observations, retaining `sourceWeight` and contextual guidance. When an ID also has active evidence, only that active evidence remains weighted. Append unique compounds from active weighted source findings only.
6. For policies, check nine disclosure topics separately. Missing topics produce no scored finding and no fabricated evidence.
7. Allocate rule weights in stable registry order within category caps. Clamp the category sum to 100. Assemble deduplicated, priority-sorted actions.
8. Return an immutable-by-convention plain typed result with engine version 1.2.0. No timestamps, randomness or external state affect results.

The pre-submission audit made coverage's retention/purpose qualifiers and the job compound's contextual checks use the same compatibility normalization as rule matching. Proximity windows still use original-text character positions; source evidence/offsets are unchanged. This resolves full-width text inconsistencies without changing rule weights, caps, thresholds or the rule registry.

Version 1.1.0 expands S02/S08/S09 language coverage, enabling the existing C02 combination, and adds a contextual lexical shape to U04. U04's additional condition requires two adjacent opaque-looking subdomain labels plus nearby affirmative security-scare and verification wording. Its 600-character window uses original UTF-16 positions around the URL, then normalizes that bounded text. The shared matcher passes normalized match positions to contextual conditions; exposed evidence still maps to exact original UTF-16 slices. The final two hostname labels are excluded from shape checks without claiming public-suffix or organization identification. Platforms are never blacklisted. See SCORING.md for precise conditions and PHISHING-AUDIT.md for observations and limits. All 35 IDs, numerical weights, caps and concern thresholds remain unchanged.

`scoreFindings` intentionally allocates `appliedWeight` on freshly created findings before returning them. It never mutates input text or the shared rule registry. Fresh regex instances prevent persistent `lastIndex` state between analyses. The exact same input, scope, mode and engine version produce the same result.

Version 1.2.0 adds delivery, familiar-identity/changed-phone, job-deposit, account-change, indirect privacy and license coverage. The original 35 IDs remain, plus S12/P17/P18 as zero-point observations (38 total). Numerical registry weights, categories, caps, thresholds and compound dependencies remain unchanged. Input acceptance is independent of risk hits; relevant ordinary privacy clauses can complete with zero points. `evaluation/` separates exact owner development fixtures from a prelabelled, hashed 32-case agent-authored holdout and a source freeze. Evaluation does not run as part of Vitest and its failures are reported rather than tuned away. See EVALUATION.md and FUTURE-ARCHITECTURE.md; no ML model or OCR is implemented.

## Contracts

`src/types/analysis.ts` defines AnalysisInput, AnalysisResult, AnalysisMode, RiskRule, RiskIndicator, Evidence, RiskCategory, AnalysisCoverage and RecommendedAction. An evidence end is exclusive; JavaScript `originalText.slice(start,end)` reconstructs its text. Invalid/unscored states have `score: null`; they cannot be confused with zero concern.

Kinds distinguish scam indicators, privacy concerns, ordinary disclosed practices, protective statements and compound findings. Missing disclosures are coverage records, not risk findings. Zero-weight observations remain visible but do not affect scoring. Weight-positive actions drive the prioritized summary; informational findings retain their own suggested review actions.

## Safe rendering

All input and evidence are React children or textarea values. No user content becomes HTML, script, URL navigation or a CSS property. The original `highlightSegments` helper and its tests remain unchanged. The new `evidenceSegments` helper validates original slices and partitions text at evidence boundaries, retaining every related finding ID for overlap. It emits each original character once, including Unicode, line breaks and long URLs. Native highlight buttons select related findings; finding controls select and reveal corresponding text. Analyzed URLs never become executable links. Filters change presentation only.

Desktop source text has a bounded scroll area inside a sticky panel. At widths up to 900px, the panel is a disclosure and its text flows in the page without a nested scroll area. Explicit View in original text / Return to finding controls manage focus and navigation on narrow screens. Tabs implement arrow/Home/End navigation and a single active tab stop; accordions use expanded/controls relationships. DOM tests exercise these contracts without claiming browser layout verification.

## Mascot and score presentation

`mascotState` maps actual engine level labels from `LEVELS` to eleven UI states (including neutral zero) and six supplied poses. It does not duplicate score thresholds or add analysis rules. Speech is supplementary and does not create a live announcement on every keypress. A fixed illustration frame, contain sizing, responsive image sources, PNG fallback and an image-failure fallback preserve usability. CSS hover movement is subtle and disabled with reduced motion. See SHERPAW.md for asset verification.

`scoringTotals` sums already capped category scores, including combined signals once. It also exposes active raw category weights and reductions from category/overall caps. Reported observations contribute zero, with their excluded registry weight visible in technical details. Completed zero scores use a distinct neutral display heading and investigating pose with the original low-concern dialogue; the raw concern thresholds are unchanged. Non-zero low results keep the existing classification.

## Privacy boundary

The engine and UI do not import a networking client. There is no fetch, DNS lookup, analyzed-URL navigation, input logging, remote font, tracking pixel or AI dependency. The only storage API access is the language preference in `LanguageProvider`; no input or evidence enters storage. Text remains in React memory until the case is explicitly cleared, restarted through a Home entry, or the page reloads/closes. Other navigation preserves the draft/result; no history database or persistent case session is added. No secure-memory-erasure claim is made.

The hosting provider serves static assets and may process connection metadata. That is outside the analysis boundary. Production headers block script network connections, prevent framing, restrict sensitive browser capabilities and omit referrers. Deliberately selected methodology sources navigate to official external guidance; analyzed links always remain plain text.

## Design decisions and limits

- Custom CSS retains the original base/responsive/refinement layers; the final `polish` layer defines the cohesive scene, locale-aware wrapping and semantic evidence tokens. Concern selection is amber with underline/check cues; informational selection stays blue-gray. Red accents describe actual high concern, never selection alone. Brand green remains on navigation and primary actions.
- The original SVG identity and supplied local mascot files require no external font or image hosts.
- Category caps bound repeated/multiple indicators; they do not statistically calibrate risk.
- Full and excerpt policy scope share scoring; only coverage framing and advice differ.
- No history, comparison, OCR, backend, accounts or model service is included.
- Regex heuristics and a vocabulary language gate trade broad semantic understanding for inspection, reproducibility and offline operation. See SCORING.md for exact weights and TESTING.md for the evaluation's limits.

## Deployment

Vite outputs `dist/`; React Router handles client-side navigation. Vercel rewrites document routes to `index.html` while excluding assets, mascot paths and the icon. A one-day public cache header is configured for non-sensitive mascot assets. No environment variables or server functions are needed. No publication or deployment is authorized or performed in this refinement. Local preview checks verify asset bytes and MIME types, not actual Vercel header behavior.
