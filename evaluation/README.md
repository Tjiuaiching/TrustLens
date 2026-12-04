# Evaluation protocol

All inputs here are fictional or owner-sanitized. No suspicious URL is fetched.

- `owner-regressions.json`: exact 15 supplied messages, extracted before engine edits. These are now development/regression cases, not unseen evaluation. `baseline-1.1.0.json` records the actual pre-change engine; `development-1.2.0.json` records the revised engine. N/A is `score: null`, distinct from zero.
- `holdout-v1.json`: 32 agent-authored cases and expected concept labels frozen before tuning. The unchanged file SHA-256 is in `holdout-v1.sha256`. Authoring and implementing by the same agent limits independence; this is not an external or real-world benchmark. The file was not executed or used for subsequent tuning before the implementation freeze.
- `concepts.ts`: predeclared mappings of concept labels to stable finding IDs. Contextual correctness and unsupported findings require additional qualitative review; an ID hit alone does not establish semantic correctness. The two S02 labels share one consequence-pressure rule.
- `implementation-freeze.json`: first candidate's source hashes before the first holdout execution. Retained unchanged as historical provenance.
- `implementation-final.json`: final candidate's source hashes after a separate code review reproduced and corrected three P17 safeguard-negation errors using new development cases. Only `src/rules/privacy.ts` differs between these source manifests. The original seven holdout misses were not used for tuning.
- `holdout-results-1.2.0.json`: first frozen-implementation evaluation, preserved unchanged. `holdout-final-1.2.0.json`: verification rerun on already-seen fixed data after the independent safeguard correction, with its own manifest hash. This rerun is **not a new unseen evaluation**. Outcomes and seven concept misses are unchanged. Do not tune against this set and continue calling it unseen; if reused for tuning, reclassify it and create a new holdout.

Run from the project directory:

```powershell
npm.cmd exec -- tsx scripts/evaluate.ts evaluation/owner-regressions.json evaluation/development-1.2.0.json
npm.cmd exec -- tsx scripts/evaluate.ts evaluation/holdout-v1.json evaluation/holdout-final-1.2.0.json
```

The holdout is outside Vitest's regression glob. It is reported separately and does not inflate the passing regression-test count. The evaluation runner reports acceptance, scores, relevant/missed concepts, findings, evidence, actions and coverage. Expected score ceilings/floors are interpretation constraints, not target scores or population truth. No precision, recall, F1 or population accuracy is claimed.

Git attributes preserve the frozen holdout and manifest bytes so line-ending conversion cannot invalidate their provenance hashes. Do not reformat or silently regenerate these frozen artifacts.

The evaluator accepts an optional third path argument for a source manifest; the default is `implementation-final.json`. The old manifest will correctly reject the final source because of the documented safeguard correction. Both candidates are pre-release engine 1.2.0 work; the engine baseline before this task remains 1.1.0.
