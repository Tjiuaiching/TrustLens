# Architecture

TrustLens is a static React application built with Vite and strict TypeScript. React Router provides Home, Scam Analyzer, Privacy Analyzer, Methodology, About & Privacy, and a 404 view. It requires no application server or analysis API.

## Analysis pipeline

1. Validate size and meaningful context. Language hints exclude URL and email tokens; privacy relevance recognizes data handling, permissions and content rights without requiring a policy introduction.
2. Normalize Unicode compatibility characters, case and whitespace while mapping each normalized code unit to its original UTF-16 range.
3. Evaluate both EN/ID rule patterns, local context, negation and offline URL structure. Uncertain recognizable fragments receive a partial-analysis notice; unsupported input receives no score.
4. Retain exact original evidence. A rule contributes once, with up to three spans. Local narrative attribution can turn a request into an informational observation; independently active evidence still counts.
5. Generate nearby compound findings from active sources, then allocate weights within category caps and the overall cap of 100.
6. Check nine privacy disclosure topics independently. Missing topics never increase concern points.
7. Return a typed result with evidence, contributions, coverage and deduplicated actions. The same input and engine version produce the same result.

The rules live in `src/rules/`; engine functions live in `src/engines/`. `src/types/analysis.ts` defines the contracts. `text.slice(start, end)` reconstructs every evidence span; the end offset is exclusive. See [scoring](SCORING.md) for active definitions and numerical choices.

## Interface state

Each analyzer has an in-memory reducer-backed case. Editing preserves the analyzed snapshot and marks it stale; reanalysis replaces it. Start fresh resets only the selected mode. Home entry points start fresh cases, while other internal navigation preserves drafts/results. Reload clears them.

The typed localization catalogs cover 314 UI keys, all 38 findings, categories, coverage and actions. A presentation adapter translates display text without rerunning analysis or changing numbers, evidence or offsets. Only `trustlens.locale` is persisted.

Evidence components partition original text at validated boundaries, preserve overlaps and render text through React. Findings and highlights navigate bidirectionally; filters and tabs change presentation only. Sherpaw uses six original local illustrations and eleven UI states. Completed zero results use investigating artwork and neutral accents while preserving the cautionary low-concern dialogue.

## Privacy and delivery

The analysis path has no fetch/XHR/WebSocket, input logging, persistent message store, tracking or model inference. Submitted URLs never become executable links. Official Methodology references open only through deliberate navigation. Hosting still receives ordinary page/asset requests and connection metadata.

Vercel serves `dist` with SPA rewrites and declared security headers. Public mascot assets have PNG fallbacks and local WebP derivatives; `public/mascot/manifest.json` records hashes and dimensions. `scripts/optimize-mascot.py` supports asset reproduction and is not a runtime dependency.

Tests cover deterministic analysis, exact offsets, caps, contextual recommendations, safe rendering, localization, session behavior and asset integrity. [Testing](TESTING.md) distinguishes automated checks from browser QA. [Evaluation](EVALUATION.md) records detection limits; [future architecture](FUTURE-ARCHITECTURE.md) describes unimplemented research options.
