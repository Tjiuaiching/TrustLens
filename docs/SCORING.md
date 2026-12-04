# Scoring methodology

Engine **1.2.0**. Generated from active registries with `npm run docs:scoring`.

Scores describe matched wording, not probabilities, validated accuracy or legal compliance. Each rule contributes at most once; repeated evidence does not multiply its weight.

```text
categoryScore = min(categoryCap, sum(unique active rule weights))
totalScore = min(100, sum(categoryScore))
```

## Concern levels

| Score | Classification |
| --- | --- |
| 0–19 | Few indicators detected |
| 20–39 | Some concerns |
| 40–69 | Elevated concern |
| 70–100 | High concern |

Completed zero results display ‘No known indicators matched’ with neutral accents. Informational/protective observations remain visible. This display distinction does not change thresholds.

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

## Text rules

| ID | Mode | Category | Observation | Kind | Weight |
| --- | --- | --- | --- | --- | --- |
| S01 | scam | urgency | Pressure to act quickly | indicator | 12 |
| S02 | scam | threat | Threats or contextual account and delivery pressure | indicator | 18 |
| S03 | scam | credentials | Request for a secret or verification code | indicator | 28 |
| S04 | scam | credentials | Request for identity or bank details | indicator | 16 |
| S05 | scam | financial | Advance fee or payment to unlock a benefit | indicator | 24 |
| S06 | scam | financial | Guaranteed returns or an unexpected prize | indicator | 18 |
| S07 | scam | financial | Payment outside normal protections | indicator | 20 |
| S08 | scam | impersonation | Claimed authority or familiar identity | indicator | 8 |
| S09 | scam | links | Request to follow a link | indicator | 8 |
| S10 | scam | secrecy | Discourages independent verification | indicator | 15 |
| S11 | scam | installation | Request to install software or allow remote access | indicator | 25 |
| S12 | scam | financial | Short-term financial projection stated | indicator | 0 |
| P01 | privacy | collection | Data collection or service access disclosed | disclosed | 0 |
| P02 | privacy | collection | Precise location or sensitive data collection | concern | 12 |
| P03 | privacy | sharing | Sharing with advertising partners | concern | 18 |
| P04 | privacy | sharing | Sale of personal information | concern | 24 |
| P05 | privacy | sharing | Third-party or affiliate sharing disclosed | disclosed | 0 |
| P06 | privacy | tracking | Behavioral profiling or tracking across services | concern | 16 |
| P07 | privacy | retention | Indefinite or open-ended retention | concern | 18 |
| P08 | privacy | retention | A concrete retention period is stated | protective | 0 |
| P09 | privacy | control | A user control is described | protective | 0 |
| P10 | privacy | control | A data control is explicitly restricted | concern | 15 |
| P11 | privacy | changes | Changes without meaningful notification | concern | 12 |
| P12 | privacy | usage | Broad rights over submitted content | concern | 18 |
| P13 | privacy | usage | Content or data used for model training | concern | 14 |
| P14 | privacy | transfers | International transfers disclosed | disclosed | 0 |
| P15 | privacy | purpose | Broad or unspecified purposes | concern | 12 |
| P16 | privacy | sharing | A no-sale statement is present | protective | 0 |
| P17 | privacy | control | Purpose, consent or local-processing safeguard stated | protective | 0 |
| P18 | privacy | changes | Policy-change notification is described | protective | 0 |

## Offline URL rules

| ID | Condition | Weight |
| --- | --- | --- |
| U01 | Known shortener host: bit.ly, tinyurl.com, t.co, s.id, rb.gy or fictional short.example | 12 |
| U02 | IPv4 or bracketed IPv6 hostname | 14 |
| U03 | Punycode hostname containing xn-- | 10 |
| U04 | Embedded user information, more than five host labels, URL length >220, or contextual opaque subdomains | 12 |

The additional U04 condition requires two adjacent subdomain labels, each 8–40 ASCII alphanumeric characters with at least three digits and two letters, plus affirmative security-scare and verification wording within 600 original UTF-16 characters on either side of the URL. The final two labels are excluded; this does not identify a public suffix or organization. Shared hosting is not blacklisted. Parsing performs no DNS, redirects, reputation or destination checks.

## Compound rules

| ID | Supporting signals | Weight |
| --- | --- | --- |
| C01 | S01 + S03 | 15 |
| C02 | S02 + S09 | 12 |
| C03 | S05 | 15 |
| C04 | S08 + S03 | 15 |

Compounds use active sources and share a category capped at 40. Supporting first spans must be within 600 original UTF-16 characters. C03 additionally requires employment context within 180 original characters of fee evidence. Proximity is a heuristic, not semantic understanding.

## Context and evidence

Validity, language confidence, privacy relevance and risk matching are separate. Both EN/ID patterns run together. URLs/emails do not establish language. Usually 20 characters/four words are required; recognizable supported short text can use 12 characters/three distinct words. Unsupported/unrelated input is unscored; uncertain recognizable fragments receive a partial-analysis notice.

NFKC, lowercase and whitespace normalization retain original UTF-16 ranges. Starts are zero-based and ends exclusive: originalText.slice(start, end) equals the evidence. A rule retains up to three spans; overlaps do not duplicate source characters.

Local negation distinguishes protective wording from active requests. Attributed stories or educational requests may become reported observations: sourceWeight retains the registry weight, while weight/appliedWeight are zero. Technical details distinguish this context exclusion from cap reductions. Active evidence elsewhere still counts. Reported-only advice does not assume a current payment or disclosure.

S12 projections, P17 purpose/consent/local-processing safeguards and P18 notifications add zero points. Amounts, currencies and returns are not calculated or validated. Safeguards describe wording, not verified practices; they never cancel independent concerns. Ordinary permissions and limited service licenses are not inherently harmful.

## Privacy disclosure coverage

Nine independent topics: collection, sharing, tracking, retention, control, changes, usage, transfers and purpose. Missing topics add no concern points or invented evidence. Retention without a recognized period/criterion and broad-purpose wording may be unclear. Excerpt mode allows absent topics to appear elsewhere in the full policy.

## Examples

Please send your OTP immediately. produces S01 12 + S03 28 + C01 15 = **55**, elevated concern. This is not a 55% fraud probability.

| Bundled example | Mode | Score | Weighted findings |
| --- | --- | ---: | ---: |
| Bank verification request | scam | 100 | 9 |
| Tawaran pekerjaan | scam | 75 | 5 |
| Unexpected prize | scam | 100 | 7 |
| Marketplace payment | scam | 47 | 3 |
| Ordinary payment reminder | scam | 0 | 0 |
| Protective security warning | scam | 0 | 0 |
| Advertising & broad sharing | privacy | 100 | 9 |
| Clear retention & choices | privacy | 0 | 0 |
| Unclear retention | privacy | 18 | 1 |
| Explicit no-sale statement | privacy | 0 | 0 |
| A single policy excerpt | privacy | 12 | 1 |
| Kebijakan privasi | privacy | 64 | 4 |

## Limits and references

Weights and thresholds are heuristic choices. Quotation, complex negation, indirect language and unfamiliar wording can fail; see [evaluation](EVALUATION.md). A low score does not establish safety. Sender identity, actual practices and legal compliance are not verified.

Conceptual references: [FTC scam guidance](https://consumer.ftc.gov/articles/how-avoid-scam), [FTC phishing guidance](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams), [ICO transparency topics](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/). These organizations do not endorse the numerical scoring.
