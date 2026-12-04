# Evaluation data

All inputs are fictional or sanitized. No analyzed URL is fetched.

| Files | Purpose |
| --- | --- |
| `owner-regressions.json`, `concepts.ts` | Development fixtures and labels used by automated tests |
| `baseline-1.1.0.json`, `development-1.2.0.json` | Reproduced before/after findings, evidence, actions and coverage |
| `holdout-v1.json`, `holdout-v1.sha256` | Prelabelled synthetic evaluation set frozen before tuning |
| `implementation-freeze.json`, `holdout-results-1.2.0.json` | First frozen candidate and evaluation |
| `implementation-final.json`, `holdout-final-1.2.0.json` | Final candidate after a separately tested safeguard correction; known-set verification, not a new unseen evaluation |

```sh
mkdir tmp
npm exec -- tsx scripts/evaluate.ts evaluation/owner-regressions.json tmp/development-results.json
npm exec -- tsx scripts/evaluate.ts evaluation/holdout-v1.json tmp/holdout-results.json
```

Skip `mkdir` if the directory exists. In PowerShell, use `npm.cmd`. An optional third argument selects a source manifest; the default is `implementation-final.json`. The evaluator verifies input and source hashes. The old manifest intentionally rejects final source because of the recorded safeguard correction.

Do not reformat frozen artifacts. Git attributes preserve their checkout bytes. Legacy commit IDs record private pre-publication provenance; reproducibility checks use file-content hashes.

The holdout is outside Vitest and is not counted as passing unit tests. Its seven missed concepts were not used for tuning. If reused for tuning, reclassify it and create a new holdout. The two S02 labels share one consequence-pressure rule. Synthetic internal labels are not external ground truth or population accuracy.
