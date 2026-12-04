# Scoring methodology

Engine version: **1.2.0**.

TrustLens scores matched wording. These original prototype weights and thresholds are not validated probabilities, accuracy measures, legal advice or a compliance test. Reference organizations do not endorse the scores.

## Calculation

```text
categoryScore = min(categoryCap, sum(unique matched rule weights))
totalScore = min(100, sum(categoryScore))
```

Compound findings are included in their own category capped at 40. Every rule contributes at most once; up to three original spans can illustrate it. Rules are allocated weight in the stable order listed below; the UI displays base and applied weights. Repeated matches add no weight. Zero-point observations do not subtract from scores.

## Levels

| Score | Label |
| --- | --- |
| 0–19 | Few indicators detected |
| 20–39 | Some concerns |
| 40–69 | Elevated concern |
| 70–100 | High concern |

## Category caps

| Mode | Category | Cap |
| --- | --- | --- |
| scam | Urgency & pressure | 18 |
| scam | Threats & intimidation | 20 |
| scam | Sensitive information | 30 |
| scam | Financial manipulation | 28 |
| scam | Impersonation signals | 12 |
| scam | Link behavior | 22 |
| scam | Secrecy & isolation | 15 |
| scam | Access & installation | 25 |
| privacy | Data collection | 16 |
| privacy | Data sharing | 28 |
| privacy | Tracking & profiling | 20 |
| privacy | Data retention | 18 |
| privacy | Your controls | 15 |
| privacy | Policy changes | 12 |
| privacy | Content & data usage | 20 |
| privacy | International transfers | 10 |
| privacy | Purpose of processing | 12 |
| both | Combined signals | 40 |

## Active text rules

| ID | Mode | Category | Finding | Kind | Severity | Weight | Rationale |
| --- | --- | --- | --- | --- | --- | --- | --- |
| S01 | scam | urgency | Pressure to act quickly | indicator | medium | 12 | ftc |
| S02 | scam | threat | Threats or contextual account and delivery pressure | indicator | high | 18 | ftc |
| S03 | scam | credentials | Request for a secret or verification code | indicator | high | 28 | ftc |
| S04 | scam | credentials | Request for identity or bank details | indicator | medium | 16 | ftc |
| S05 | scam | financial | Advance fee or payment to unlock a benefit | indicator | high | 24 | ftc |
| S06 | scam | financial | Guaranteed returns or an unexpected prize | indicator | medium | 18 | ftc |
| S07 | scam | financial | Payment outside normal protections | indicator | high | 20 | ftc |
| S08 | scam | impersonation | Claimed authority or familiar identity | indicator | low | 8 | ftc |
| S09 | scam | links | Request to follow a link | indicator | low | 8 | ftc |
| S10 | scam | secrecy | Discourages independent verification | indicator | high | 15 | prototype |
| S11 | scam | installation | Request to install software or allow remote access | indicator | high | 25 | ftc |
| S12 | scam | financial | Short-term financial projection stated | indicator | info | 0 | prototype |
| P01 | privacy | collection | Data collection or service access disclosed | disclosed | info | 0 | ico |
| P02 | privacy | collection | Precise location or sensitive data collection | concern | medium | 12 | prototype |
| P03 | privacy | sharing | Sharing with advertising partners | concern | medium | 18 | prototype |
| P04 | privacy | sharing | Sale of personal information | concern | high | 24 | prototype |
| P05 | privacy | sharing | Third-party or affiliate sharing disclosed | disclosed | info | 0 | ico |
| P06 | privacy | tracking | Behavioral profiling or tracking across services | concern | medium | 16 | prototype |
| P07 | privacy | retention | Indefinite or open-ended retention | concern | medium | 18 | ico |
| P08 | privacy | retention | A concrete retention period is stated | protective | info | 0 | ico |
| P09 | privacy | control | A user control is described | protective | info | 0 | ico |
| P10 | privacy | control | A data control is explicitly restricted | concern | medium | 15 | prototype |
| P11 | privacy | changes | Changes without meaningful notification | concern | medium | 12 | prototype |
| P12 | privacy | usage | Broad rights over submitted content | concern | high | 18 | prototype |
| P13 | privacy | usage | Content or data used for model training | concern | medium | 14 | prototype |
| P14 | privacy | transfers | International transfers disclosed | disclosed | info | 0 | ico |
| P15 | privacy | purpose | Broad or unspecified purposes | concern | medium | 12 | prototype |
| P16 | privacy | sharing | A no-sale statement is present | protective | info | 0 | ico |
| P17 | privacy | control | Purpose, consent or local-processing safeguard stated | protective | info | 0 | prototype |
| P18 | privacy | changes | Policy-change notification is described | protective | info | 0 | prototype |

## Offline URL rules

| ID | Condition | Weight |
| --- | --- | --- |
| U01 | Known shortener host: bit.ly, tinyurl.com, t.co, s.id, rb.gy, or fictional short.example (www prefix ignored) | 12 |
| U02 | IPv4 or bracketed IPv6 hostname | 14 |
| U03 | Punycode hostname containing xn-- | 10 |
| U04 | Embedded username/password, more than five hostname labels, URL length >220, or the contextual opaque-subdomain condition below | 12 |

All use the links category cap of 22. Only http(s) and www forms are parsed. The URL constructor does not perform a network request. Reputation, redirects, DNS, TLS and destination content are not checked. Shorteners can be legitimate; international names are not inherently deceptive.

The additional U04 condition requires two adjacent subdomain labels, each 8–40 ASCII alphanumeric characters with at least three digits and two letters, plus affirmative security-scare and account-verification wording within 600 original UTF-16 characters on either side of the URL. The last two host labels are excluded from this lexical shape check; this is not public-suffix parsing or an ownership claim. Opaque labels alone add no points under this condition. No shared-hosting platform is blacklisted. Existing deep nesting, user-information and long-URL checks remain independent.

## Contextual message coverage (1.1.0)

S02 retains its 18-point weight and adds common EN/ID security-scare phrases only near a syntactically supplied URL plus an affirmative verification or link directive. S08 retains 8 points: standalone support roles require the security-scare/verification/URL combination within 600 normalized characters on either side, or a nearby sensitive action within its existing 180-character window. Existing explicit authority-claim patterns retain the 180-character request window. S09 retains 8 points and expands multiline link directions and account-verification wording; verification wording requires a supplied URL within its 600-normalized-character window. This low-weight observation can occur in legitimate signup mail. S03 remains exclusively about secrets; ordinary identity/account verification is not a secret request.

New contextual requests apply clause-aware protective negation, while Indonesian descriptive phrases such as `aktivitas yang tidak biasa` do not incorrectly negate a following request. Verification directed through an official app is excluded from the new verification-link context unless its clause also gives an explicit link directive. This is wording recognition, not app or sender authentication. Context windows can cross paragraphs but are bounded; nearby unrelated text, quoted examples and complex negation can still produce errors. A standard-looking URL can still be malicious, and a legitimate security notice can resemble phishing.

No IDs, weights, category caps, concern thresholds or compound dependencies changed. Existing C02 (S02 + S09, 12 points) now activates for contextual account pressure as well as account threats. The owner fixture computes 12 + 18 + 8 + 8 + 12 + 12 = 70; this is a result of the rules, never a target score or fraud probability. See PHISHING-AUDIT.md for the measured before/after fixtures and counterexamples.

## Compound rules

| ID | Required signals | Additional context | Weight |
| --- | --- | --- | --- |
| C01 | S01 + S03 | supporting first spans within 600 original UTF-16 characters | 15 |
| C02 | S02 + S09 | supporting first spans within 600 original UTF-16 characters | 12 |
| C03 | S05 | job/employment language within 180 original characters of fee evidence | 15 |
| C04 | S08 + S03 | supporting first spans within 600 original UTF-16 characters | 15 |

All compounds also require supporting first spans within 600 original UTF-16 characters. This avoids combining widely separated messages; it does not establish semantic relations.

## Context interpretation and new informational observations (1.2.0)

Input validity, language hints, privacy-domain relevance and risk matching are separate. Both supported languages are matched together. URLs and email addresses do not contribute language tokens. Recognizable short supported text can be accepted from 12 characters and three distinct words; the usual minimum remains 20 characters/four words. Uncertain recognizable fragments carry an explicit partial-analysis limitation; unsupported/unrelated input is unscored, not zero.

S02 adds conditional parcel-return/address-update/URL context and unexpected account-change/verification context. S03 adds Indonesian request-verb forms. S05 covers onboarding deposits and payments prerequisite to work; C03 recognizes nearby EN/ID employment context. S06 retains a single contribution for guarantee/no-loss assurances. S08 includes familiar-identity claims only beside money and changed-phone/number context. S10 adds discouragement of contacting the previous number only with that financial/changed-contact context. All existing numerical weights and compound dependencies remain unchanged. C02's consequence/link label includes delivery as well as account pressure.

S12 (financial projection), P17 (purpose/consent/local-processing safeguards) and P18 (policy-change notification) are new zero-point observations. S12 shows the stated amount/time wording without validating currency formats, calculating ratios or asserting that a return is unusually large. P05 includes commercial/business recipients without assuming they are advertisers; P03/P06 require advertising/cross-service wording. Passive retention/no-sale forms, broad-purpose wording and broad-content rights are expanded. Ordinary service permissions and limited licenses add no concern points merely for existing. Protective findings never cancel independent concerns.

Locally attributed reports and educational requests are downgraded to informational `reported` findings before compound generation. `sourceWeight` retains the registry base weight, `weight` is zero for that observation, and `appliedWeight` is zero. Technical details label this exclusion as reported context, not a category-cap reduction. Only active evidence remains in a weighted finding if reported and active instances share an ID. Reported-only recommendations discuss the scenario instead of telling the reader to pause payment or share credentials. This bounded interpretation can still fail on indirect attribution, long quotations and mixed intent. It is not a new negative weight or a change to registry weights.

Completed zero results display 'No known indicators matched', a neutral score accent and investigating Sherpaw with the approved cautionary dialogue. Informational/protective observations remain visible. Non-zero low scores keep the existing classification. This is presentation, not a threshold change. Evaluation results, including seven missed holdout concepts, are recorded in EVALUATION.md.

## Evidence and normalization

NFKC normalization per Unicode code point, lowercase conversion, smart-apostrophe normalization and whitespace normalization map every normalized code unit back to an original UTF-16 range. `text.slice(start, end)` equals every evidence string. Offsets are zero-based, with an exclusive end. The highlighter rejects invalid ranges and merges overlap before rendering React text nodes.

Basic clause-aware negation suppresses many positive patterns after not/never/jangan/tidak. Explicit negative restrictions and secrecy rules are intentionally handled separately. This is a bounded heuristic, not natural-language understanding. Quotation, obfuscation, complex negation and transliteration can fail.

## Privacy coverage

Nine wording checks run independently of concern scoring: collection, sharing, tracking, retention, control, changes, usage, transfers, purpose. Missing topics carry zero points and no invented evidence. Retention wording without a numeric period or recognized criteria is marked unclear; broad purpose wording is marked unclear. Recognized wording does not establish completeness. In excerpt mode, absent categories explicitly refer users to the full policy.

## Example calculation

`Please send your OTP immediately.` produces S01 urgency 12 + S03 secret request 28 + C01 compound 15 = **55**, elevated concern. No rule repetition changes that score.

## Investigation workspace totals

The Score breakdown reads `CategoryScore.score`, where category caps have already been applied. It sums those category contributions exactly once, including the combined-signals category. It displays `AnalysisResult.score` as the final score; it does not calculate a replacement risk assessment.

For the bundled bank example, the actual rule-weight total is 131; category caps remove 2, leaving 129 before the overall cap. Combined signals contribute 40 within that total. The maximum is 100, the overall cap removes 29, and the final score is 100. These documentation values are generated from the engine; no example total is hardcoded in the interface.

Category bars represent applied points relative to that category's cap, never a probability. Per-rule technical details expose base/applied weights, reported-context exclusion and original offsets. Missing disclosures remain independent of these totals. Version 1.2.0 expands detection/context coverage; numerical weights, caps and thresholds remain unchanged.

## Bundled examples (computed by this script)

| Example | Mode | Scope | Score | Weighted findings |
| --- | --- | --- | --- | --- |
| Bank verification request | scam | full | 100 | 9 |
| Tawaran pekerjaan | scam | full | 75 | 5 |
| Unexpected prize | scam | full | 100 | 7 |
| Marketplace payment | scam | full | 47 | 3 |
| Ordinary payment reminder | scam | full | 0 | 0 |
| Protective security warning | scam | full | 0 | 0 |
| Advertising & broad sharing | privacy | full | 100 | 9 |
| Clear retention & choices | privacy | full | 0 | 0 |
| Unclear retention | privacy | full | 18 | 1 |
| Explicit no-sale statement | privacy | full | 0 | 0 |
| A single policy excerpt | privacy | excerpt | 12 | 1 |
| Kebijakan privasi | privacy | full | 64 | 4 |

## Conceptual sources

- [FTC: How to avoid a scam](https://consumer.ftc.gov/articles/how-avoid-scam)
- [FTC: Recognize and avoid phishing](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams)
- [ICO: What privacy information should we provide?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/)

FTC guidance informs pressure, impersonation, financial and secret-request patterns. ICO transparency concepts inform disclosure topics, retention and user-control wording. Privacy concern weights, secrecy heuristics, compound weights, URL parsing choices and all numerical scores are original prototype decisions. See the source modules for exact executable patterns.
