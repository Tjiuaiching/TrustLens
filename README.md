# TrustLens

TrustLens helps people inspect suspicious messages and privacy clauses before deciding what to do. Built by **Acecoops**, it analyzes English and Indonesian text locally in the browser.

**Live app:** [trustlens-acecoops.vercel.app](https://trustlens-acecoops.vercel.app)

## Problem and approach

Messages can pressure people into sharing information or sending money, while privacy policies can hide important choices in dense wording. TrustLens connects each detected pattern to the original text, explains its contribution and suggests a practical next step.

## Features

- **Scam Analyzer:** contextual account and delivery pressure, secret requests, identity claims, payments, suspicious links and combined signals.
- **Privacy Analyzer:** data use, sharing, tracking, retention, content rights and protective disclosures. Full-policy and excerpt modes keep disclosure coverage separate from concern scoring.
- **Interactive evidence:** navigate between findings and exact original-text highlights, including overlapping evidence.
- **Explainable scoring:** inspect rule weights, category caps, combined signals and the score calculation.
- **English / Bahasa Indonesia:** switch the interface without changing input, results or evidence offsets.
- **Sherpaw:** a visual companion whose expressions follow the analysis state. Zero results use a neutral presentation.

## Technology

React, TypeScript, Vite, React Router, Lucide icons and custom CSS. Vitest and Testing Library cover engine and interface behavior; ESLint and strict TypeScript check the source.

The application uses deterministic rules. It has no backend, ML model, LLM inference or OCR. AI-assisted development is separate from the application's implemented analysis.

## Run locally

Requires Node.js **22.12 or later** and npm.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. In Windows PowerShell, use `npm.cmd` if script execution policy blocks `npm`.

## Verify

```sh
npm run lint
npm run test -- --maxWorkers=1
npm run build
npm audit
```

Single-worker execution avoids resource-sensitive DOM timeouts. The current suite has **394 passing tests**. For production HTTP checks, start `npm run preview`, then run `node scripts/check-preview.mjs http://127.0.0.1:4173` using the printed port. See [testing](docs/TESTING.md).

## Architecture and privacy

```mermaid
flowchart LR
  Input[Submitted text] --> Validate[Validity, language and relevance]
  Validate --> Normalize[Normalize with original-offset map]
  Normalize --> Rules[Contextual EN/ID rules and offline URL parsing]
  Rules --> Score[Unique findings, compounds and capped weights]
  Rules --> Coverage[Separate privacy disclosure coverage]
  Score --> Results[Evidence, explanations and actions]
  Coverage --> Results
```

Analysis runs entirely in the browser. Submitted text is not uploaded for analysis. Drafts, results and evidence remain in page memory; only the EN/ID preference persists in `localStorage`. No account or secret environment variables are required. Analyzed URLs remain inert text and are never visited automatically.

See [architecture](docs/ARCHITECTURE.md) and [scoring methodology](docs/SCORING.md). Engine **1.2.0** contains **38 rules/observations**; the interface has **314 bilingual keys**. Scores sum unique rule contributions within category caps and an overall cap of 100. Missing privacy disclosures add no points. Reported requests and protective observations remain distinguishable from active concerns.

## Evaluation and limitations

All 15 supplied development cases now complete analysis. A separate frozen, internally authored 32-case evaluation accepted 30 relevant inputs and rejected two, but **missed seven concepts across six cases**, including an indirect advertising clause that scored zero. The subsequent verification rerun used already-seen data; it is not a new unseen benchmark. [Evaluation results and reproducible data](docs/EVALUATION.md) include the misses.

These are synthetic regression and evaluation results, not scientifically validated accuracy. Finite wording coverage, indirect language, quotation and complex negation can cause errors. A low score does not establish safety. TrustLens does not confirm fraud, authenticate senders, check live URL reputation, verify company practices or determine legal compliance.

Optional local semantic classification and screenshot OCR are [future research options](docs/FUTURE-ARCHITECTURE.md), not implemented features.

## Deployment

Vercel configuration is included: **Vite**, build `npm run build`, output `dist`, no environment variables. Import this repository with its root as the project root. Verify direct routes `/scam`, `/privacy`, `/methodology` and `/about`, assets and response headers after deployment.

## Artwork

Sherpaw mascot illustrations were created using ChatGPT Image Generation specifically for TrustLens.
