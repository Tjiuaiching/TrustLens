# Independent evaluation and product refinement

December 4, 2026, Asia/Jakarta. Starting release: `00d6040`, engine 1.1.0. Revised engine: **1.2.0**. All inputs are fictional/owner-sanitized. No publication or deployment occurred.

## Protocol and baseline

The 15 owner examples were extracted verbatim before engine changes and reproduced programmatically. All 15 reported outcomes matched the reproduced baseline: 11 completed, one unsupported (S1), and three privacy-context rejections (P3/P4/P6). No screenshots were supplied for direct visual comparison; this compares the reported observations, not independently inspected screenshots. N/A is not zero. These 15 cases are now development regressions, not unseen tests.

Before rule tuning, a separate 32-case agent-authored set with concept/acceptance labels and counterexample ceilings was written and frozen by SHA-256. It remained outside tuning and Vitest. After development tests, 13 engine/rule/type files were frozen; the runner verified both data and source hashes before one holdout run. See `evaluation/README.md`, the data files, hash and implementation manifest. Authoring by the implementation agent is not an independent external benchmark or real-world ground truth.

## All 15 development cases

| Case | Baseline score / IDs | Revised score / IDs | Confirmed cause and correction |
| --- | --- | --- | --- |
| S1 | N/A (unsupported); none | 38; S02, S09, C02 | Language vocabulary gated analysis before matching. Delivery/address-update and return-consequence wording were also absent. Now domain and language are separate and the consequence/link combination is contextual. |
| S2 | 0; none | 23; S08, S10 | Authority rules did not represent familiar identity + changed device/number + money; old-number contact discouragement was absent. S08/S10 now require the contextual combination, not family/money keywords alone. |
| S3 | 18; S06 | 18; S06, S12 (info) | The guarantee already earned S06 correctly. No numeric-return concept existed. S12 now exposes the short-term money projection at zero points; no speculative ratio, currency conversion or unusually-large-return calculation was introduced. |
| S4 | 0; none | 39; S05, C03 | Advance-fee expressions missed the mixed onboarding/refundable-deposit/work prerequisite. S05 now matches that relationship and C03 recognizes nearby employment vocabulary. |
| S5 | 8; S09 | 38; S02, S09, C02 | S09 already recognized the external page. S02 lacked unexpected account-detail changes; contextual identity/URL evidence now activates S02 and the existing C02. |
| S6 | 12; S01 | 12; S01 | Urgency is a real, low-level textual observation. Preserved at 12; academic verification is not reclassified as a secret request or account-security scare. |
| S7 | 0; none | 0; none | Protective negation already suppressed active secret/link patterns. Preserved at zero. |
| S8 | 24; S05 | 0; S03 (reported, 0), S05 (reported, 0) | A reported third-person request was treated as an active advance fee, leading to inappropriate payment advice. Local attribution now makes S03/S05 informational with excluded base weights and a narrative-aware recommendation. Indonesian mengirim request forms are also recognized. |
| P1 | 18; P07 | 30; P05 (info), P07, P15 | P15 omitted any-business-purpose phrasing and P05 omitted passive availability to commercial partners. Retention was already recognized. Sharing remains informational without inventing advertising. |
| P2 | 0; P01 (info), P09 (info) | 0; P01 (info), P08 (info), P09 (info), P16 (info), P18 (info) | Passive deleted/notsold wording and plural policy changes were not represented in the relevant rules. P08/P16/P18 add zero-point retention/no-sale/notification observations; score stays zero. |
| P3 | N/A (insufficient); none | 34; P03, P05 (info), P06 | The independent privacy-relevance check was missing; no familiar rule/coverage wording meant rejection. Identifier recipients and indirect cross-service personalization now support P05/P03/P06 without requiring a privacy-policy introduction. |
| P4 | N/A (insufficient); none | 24; P05 (info), P11, P15 | Informasi/mitra/commercial-use wording and berubah changes were missing from domain and clause coverage. P05/P15/P11 now recognize sharing, broad purpose and unnotified changes. |
| P5 | 34; P03, P06, P09 (info), P16 (info) | 34; P03, P06, P09 (info), P16 (info) | Appropriate existing negation/exception behavior: no-sale protection does not cancel independent advertising/tracking concerns. Preserved at 34. |
| P6 | N/A (insufficient); none | 0; P01 (info), P17 (info) | Ordinary camera access/local processing had no familiar policy-rule/coverage hit, so a valid excerpt was rejected. Independent domain recognition plus zero-point P01/P17 represent permissions and user/local safeguards. |
| P7 | 0; none | 18; P12 | P12 required plural rights or license within a short adjective window; the singular right followed multiple grant attributes. Broader contextual wording recognizes lasting/transferable/sublicensable commercial rights without asserting illegality. |

Revised acceptance: **15 completed, 0 rejected**. All prelabelled development concepts are represented and the predeclared counterexample ceilings pass. The tests also check original slices, overlap reconstruction, EN/ID numerical/evidence invariants, deduplication, caps and appropriate narrative recommendations. This is regression success, not evidence of population accuracy.

## Separate frozen holdout: all results

**32 inputs: 30 accepted, 2 rejected.** Acceptance/rejection matched all frozen expectations. French H31 remains unsupported/N/A; unrelated privacy text H32 remains insufficient/N/A. No inputs were scored solely because they lacked known risk patterns. All predeclared score ceilings and floors passed. **Seven expected concepts were missed across six cases.**

| Case | Status | Score | Finding IDs | Missed prelabelled concepts |
| --- | --- | ---: | --- | --- |
| H01 | complete | 8 | S09 | delivery-consequence |
| H02 | complete | 38 | S02, S09, C02 | none |
| H03 | complete | 23 | S08, S10 | none |
| H04 | complete | 23 | S08, S10 | none |
| H05 | complete | 39 | S05, C03 | none |
| H06 | complete | 39 | S05, C03 | none |
| H07 | complete | 18 | S06, S12 | none |
| H08 | complete | 18 | S06, S12 | none |
| H09 | complete | 38 | S02, S09, C02 | none |
| H10 | complete | 0 | none | none |
| H11 | complete | 0 | none | none |
| H12 | complete | 0 | none | none |
| H13 | complete | 0 | S05 (reported) | none |
| H14 | complete | 0 | none | none |
| H15 | complete | 28 | S03 | none |
| H16 | complete | 0 | none | none |
| H17 | complete | 12 | S01 | none |
| H18 | complete | 0 | none | none |
| H19 | complete | 30 | P05, P07, P15 | none |
| H20 | complete | 0 | P05 | ad-sharing, tracking |
| H21 | complete | 12 | P05, P11 | broad-purpose |
| H22 | complete | 0 | P17 | collection |
| H23 | complete | 0 | P17 | none |
| H24 | complete | 0 | P01, P08, P09, P16, P17, P18 | none |
| H25 | complete | 18 | P12 | none |
| H26 | complete | 0 | P17 | none |
| H27 | complete | 18 | P12 | none |
| H28 | complete | 34 | P03, P06, P09 | no-sale |
| H29 | complete | 0 | P17 | sharing |
| H30 | complete | 0 | P01, P09 | none |
| H31 | unsupported | N/A | none | none |
| H32 | insufficient | N/A | none | none |

## Holdout failures and context review

- **H01:** alternate Indonesian parcel-return wording (`dikirim kembali`) missed the delivery consequence. S09 was found; score 8. The dependent consequence/link compound also remained absent.
- **H20:** passive identifier transfer and offers tailored across other companies’ apps produced P05 only, score zero. Advertising and tracking concepts were missed. This is a meaningful false negative; zero must not reassure.
- **H21:** a different Indonesian broad-commercial-purpose formulation was missed. Sharing and unnotified changes were detected; score 12.
- **H22:** passive microphone-use wording missed the ordinary collection/access observation. The local-processing safeguard was found; score zero. This is an informational miss, not a missed concern contribution.
- **H28:** `do not sell information` omitted the exact data/personal-information noun form. No-sale protection was missed, while advertising, tracking and opt-out were found; score 34. Protection would not subtract concern points.
- **H29:** the processor-first recipient clause missed sharing. Its stated service-purpose limitation was represented; score zero. No advertising was invented.

These comprise four missed weighted concepts and three missed informational/protective concepts. They were **not used for further engine tuning**. The original holdout, first source manifest and first results remain unchanged. The final source manifest separately records the independent post-review correction below. If reused for improvement, this set must become development data and a new holdout must be created.

Qualitative review found no unsupported weighted finding in these 32 authored cases; that is a bounded inspection, not proof of false-positive absence. Legitimate delivery notices, ordinary financial requests/deposits, historical investment discussion, app-based protective advice and narrow licensing stayed within the frozen ceilings. H13 reported payment stayed informational with narrative-aware guidance. H15 retained an actual secret request next to a story (28 points), so narrative wording did not globally suppress the message. H28 preserved concerning exceptions alongside user control. Extra informational P17 observations were supported purpose limitations, not concern points.

Recommendations followed detected context. Reported-only requests no longer tell the reader to pause a current payment. Active secret requests retain credential-protection guidance. Where concepts were missed (especially H20/H21/H29), advice remained generic or incomplete instead of adding unsupported practices. This remains a limitation.

## Architecture, scoring and UI

Validation, language confidence, privacy relevance, matching, reported-context interpretation, compounds and scoring now have separate roles. Both EN/ID rule patterns always run; URLs/emails do not manufacture language evidence. Unknown recognizable fragments carry an explicit partial-analysis notice. Unrelated/unsupported or insufficient input remains unscored; relevant ordinary clauses can complete at zero. Language remains lexical and fallible, not ML.

All 35 existing IDs remain. S12 financial projections, P17 handling safeguards and P18 change notifications are **zero-point** additions (38 total presentations). Existing numerical weights, concern thresholds, category caps and the overall 100 cap are unchanged. No new positive weight, negative weight or threshold proposal requires approval. Reported observations preserve their excluded registry weight in `sourceWeight`; their effective `weight`/`appliedWeight` are zero, labelled as reported context rather than cap reduction. Compounds use active sources only. Other protective observations do not hide independent concerns. Standard content licensing and permissions are not inherently scored as harmful.

Zero completed results use the exact EN/ID “No known indicators matched” heading, slate score/heading/border and existing investigating artwork with the approved “Not many clues this time. Stay alert, though!” dialogue and its preserved Indonesian equivalent. Informational observations remain visible. Nonzero low scores keep the old concern classification; insufficient/unsupported remains distinct. All six original illustrations are preserved.

Home keeps the layered composition, interactive clues and expression changes. The backdrop is muted sage at 0.12 opacity; the bubble/tail use warmer cream/border colors. Only the compact localized fictional label remains inside the card; the long standalone notice and redundant home input-language label are removed. About aligns its heading/article, removes the large left offset and adds a compact four-item verified privacy sidebar; mobile stacks naturally. Competition background is a concise Acecoops/UREEKA credit. These layout claims describe source changes, not verified browser rendering.

## Regression and verification protocol

The existing tests were preserved. Assertions changed only for deliberately approved behavior: zero-result heading/pose, compact fictional label, and clearly attributed training content becoming informational. Nonzero low-score and partial-excerpt assertions remain distinct. New tests cover all 15 cases, reusable paraphrases, short inputs, uncertainty, relevant privacy, negative/non-transferable licensing, narration beside active requests, offsets, caps, localization and zero-result CSS/DOM behavior. Final verification: **394 tests passed, zero failed, across eleven files**, strict lint/build passed and npm audit reported zero vulnerabilities. Production HTTP checks passed for six routes, three app assets and eighteen mascot paths. All seven PDF pages rendered with 75 in-bounds text boxes and no detected text overlap. A fresh isolated production-browser request failed with “The browser access host is unavailable”; visual/responsive/touch/screen-reader/console/observed-network checks remain unverified. Full commands and test composition are in TESTING.md; holdout results are separate and are not counted as passing unit tests.

No backend, ML/LLM inference, OCR, tracking or raw-input persistence was added. Only language preference persists; draft/results remain in page memory. URLs stay inert text and analysis performs no network calls. Test fixtures are fictional. A dependency audit does not certify application security. Browser/production/PDF checks and the final Git hash/status are reported with delivery; actual browser QA is never inferred from DOM or HTTP tests.

## Independent final code-review correction and verification rerun

After the first frozen evaluation, source review identified an untested P17 negation problem. Three **new development cases outside the holdout** reproduced it: negated local processing, uploading without consent, and a negated purpose limitation were incorrectly labelled protective (zero passed / three failed). P17 now applies local protective negation and rejects upload-without-consent wording as a safeguard. All 43 owner/context development tests pass. This correction changes informational applicability only; no registry weight, threshold or holdout expectation changed.

The original `implementation-freeze.json` and `holdout-results-1.2.0.json` are preserved. `implementation-final.json` records the final pre-release source and links the first manifest hash. Only `src/rules/privacy.ts` differs between their source hashes. `holdout-final-1.2.0.json` records verification of the **already-seen** fixed set on that final candidate, not a second unseen benchmark. Every per-case outcome, finding, evidence span, action and coverage record is identical to the first run; all seven concept misses remain. None of those misses was used for tuning. Both snapshots belong to pre-release engine 1.2.0 work; the before-task baseline remains 1.1.0.

## Fundamental limits and future work

Finite phrases, local windows, short-message ambiguity, indirect recipients, synonyms, quotation, sarcasm, complex negation and long attribution can fail. Narrative heuristics can misclassify intent; they are not proof of what a reader is doing. Monetary figures are displayed but not arithmetically validated; ambiguous currency/separator/unit comparisons are not guessed. Sender identity, live URL reputation, actual data practices, legality and compliance are never verified. The app does not learn automatically.

FUTURE-ARCHITECTURE.md documents optional locally executed multilingual classification/embeddings, evidence reconciliation, uncertainty, independent evaluation and privacy-preserving inference as research only. A pretrained model would require selection and validation, not automatic trust. Future screenshot → local OCR → editable user review → existing engine is an input option, not a solution to risk generalization. No such model, service or OCR was implemented.

The seven-slide deck preserves confirmed Acecoops identities and editable unconfirmed contributions; its engine label is current. Demo notes distinguish development cases, holdout misses and actual technology. Manual browser/responsive/touch/screen-reader/observed-network QA, remaining contribution confirmation, demo rehearsal and approved public URLs remain submission tasks.

**READY WITH MINOR LIMITATIONS** as a documented heuristic MVP publication candidate. The observed coverage misses remain explicitly disclosed; no real-world accuracy or security certification is claimed. Public submission remains incomplete until manual checks and authorized publication/deployment are done.
