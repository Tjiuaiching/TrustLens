# Future semantic analysis and screenshot input

These are unimplemented research options. The current TrustLens application runs deterministic rules entirely in the browser. AI-assisted software development does not make the application an AI/ML inference system. There is no external LLM API, backend or deployed learned model.

## Optional local semantic layer

A future pipeline could combine the existing rules with a separately evaluated, locally executed multilingual classifier:

1. Validate the input and report language/domain uncertainty.
2. Run deterministic rules with exact original-text evidence and their existing score ledger.
3. Optionally run separate scam-message and privacy-clause models locally. Candidate approaches include multilingual classification, sentence embeddings, semantic similarity to defined concepts and context-aware classification.
4. Reconcile model observations against original spans. Reject unsupported evidence, preserve conflicting signals and distinguish reported requests, protective wording, exceptions and active instructions.
5. Keep experimental semantic findings separate from the established weighted score until their definitions, calibration, failure cases and scoring policy have been independently evaluated and approved.
6. Surface uncertainty and allow review. Abstention must remain distinct from a completed zero score.

No pretrained model is assumed to improve quality automatically. Selection would require lawful/appropriate data, an external frozen benchmark, multilingual error analysis, sender/channel variation, narrative and exception tests, subgroup performance checks, device/runtime limits and independent evaluation. False reassurance, unsupported evidence and harmful recommendations matter beyond an aggregate metric. Model/version changes require reproducible evaluation, regression monitoring and a fallback to the rules.

Privacy-preserving inference would require local processing of submitted text, no telemetry containing content, explicit model-download behavior, no persistent input history and careful verification of runtime/network behavior. These would be requirements to test, not inherited guarantees. An external LLM service is outside this proposed local-first path.

## Optional screenshot input

Potential flow: **screenshot → local OCR text extraction → editable user review → existing analysis engine**.

OCR would change input convenience, not solve the engine's generalization weakness. Future work would need EN/ID recognition, local image processing, no persistent screenshot storage, editable extracted text, uncertainty cues, model-loading/performance budgets and tests for small text and unusual fonts. URL characters, currency amounts, numerical separators and line breaks need special review because recognition mistakes could change meaning and evidence. Never open OCR-extracted URLs automatically. No OCR, screenshot upload or image storage was implemented in this release.
