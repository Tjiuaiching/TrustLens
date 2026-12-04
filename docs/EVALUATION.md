# Evaluation

The fictional/sanitized cases below evaluate coverage and context, not fraud probability or legal compliance. They are internal or supplied development fixtures, not an independently validated real-world benchmark.

## Development regressions

The 15 supplied cases were reproduced with engine 1.1.0 before changes: eleven completed and four were unscored. Engine 1.2.0 accepts all fifteen. They are now development/regression cases, not unseen evaluation. N/A is distinct from zero.

| Case | Before | After | Findings after | Relevant behavior |
| --- | ---: | ---: | --- | --- |
| S1 | N/A | 38 | S02, S09, C02 | Delivery/address update and link context |
| S2 | 0 | 23 | S08, S10 | Familiar identity, changed contact and money request |
| S3 | 18 | 18 | S06, S12 (info) | Guarantee plus zero-point projection |
| S4 | 0 | 39 | S05, C03 | Mixed-language job deposit prerequisite |
| S5 | 8 | 38 | S02, S09, C02 | Account changes plus identity/page request |
| S6 | 12 | 12 | S01 | Academic urgency preserved |
| S7 | 0 | 0 | none | Protective warning preserved |
| S8 | 24 | 0 | S03 (reported), S05 (reported) | Reported requests retained without active concern points |
| P1 | 18 | 30 | P05 (info), P07, P15 | Broad purposes, recipients and retention |
| P2 | 0 | 0 | P01 (info), P08 (info), P09 (info), P16 (info), P18 (info) | Deletion, no-sale and notification observations |
| P3 | N/A | 34 | P03, P05 (info), P06 | Indirect advertising and cross-service personalization |
| P4 | N/A | 24 | P05 (info), P11, P15 | Commercial use, sharing and unnotified changes |
| P5 | 34 | 34 | P03, P06, P09 (info), P16 (info) | Concerning exceptions remain separate from protection |
| P6 | N/A | 0 | P01 (info), P17 (info) | Ordinary permissions and local processing accepted |
| P7 | 0 | 18 | P12 | Broad content-grant wording recognized |

No numerical weight, category cap or concern threshold was increased. S12, P17 and P18 add zero-point observations. Reported requests retain excluded base weights and contextual recommendations.

## Frozen evaluation

**32 prelabelled synthetic cases: 30 accepted and two correctly rejected.** Labels and score ceilings were frozen before tuning. Seven expected concepts were missed across six cases:

| Case | Score | Missed concept |
| --- | ---: | --- |
| H01 | 8 | delivery-consequence |
| H20 | 0 | ad-sharing, tracking |
| H21 | 12 | broad-purpose |
| H22 | 0 | collection |
| H28 | 34 | no-sale |
| H29 | 0 | sharing |

The indirect advertising/tracking case H20 scored zero, demonstrating why zero must not imply safety. Other misses include alternate Indonesian parcel-return/purpose wording, passive microphone access, a no-sale variation and processor-first sharing. Four missed concepts were weighted concerns; three were informational/protective. All predeclared acceptance and score constraints were met.

Legitimate delivery notifications, ordinary financial requests/deposits, historical investment discussion, protective warnings and narrow content licenses stayed within their declared ceilings. Qualitative review found no unsupported weighted finding in this small set; this does not establish general false-positive performance. Narratives stayed informational, while an active secret request beside a story still counted.

After the first frozen evaluation, separate development tests identified a safeguard-negation error. The final candidate corrected it without tuning the seven evaluation misses. A verification rerun on the already-seen fixed set produced identical outcomes; it is not a second unseen benchmark. Both source manifests and result snapshots are retained for provenance.

## Reproduction and limits

See [evaluation data and commands](../evaluation/README.md). File-content hashes are independent of Git commit IDs; legacy provenance IDs refer to private pre-publication history. Concept-ID hits require contextual review. No population accuracy, precision, recall or F1 is claimed.

Finite wording, local windows, obfuscation, quotation and complex negation can cause misses or false positives. Language identification is lexical. Monetary figures are not arithmetically validated. Sender identity, URL reputation, actual data practices and legal compliance are not verified. [Future research](FUTURE-ARCHITECTURE.md) covers unimplemented semantic/OCR options.
