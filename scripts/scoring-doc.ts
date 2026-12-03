import { writeFileSync } from "node:fs";
import { CATEGORIES, ENGINE_VERSION, LEVELS } from "../src/rules/categories";
import { SCAM_RULES } from "../src/rules/scam";
import { PRIVACY_RULES } from "../src/rules/privacy";
import { COMPOUND_RULES } from "../src/engines/scam/compounds";
import { analyze } from "../src/engines/analyze";
import { EXAMPLES } from "../src/data/examples";
import { scoringTotals } from "../src/utils/investigation";

const cappedDemo = scoringTotals(analyze(EXAMPLES.find(example => example.id === "bank")!));

const lines = [
  "# Scoring methodology",
  "",
  `Engine version: **${ENGINE_VERSION}**.`,
  "",
  "TrustLens scores matched wording. These original prototype weights and thresholds are not validated probabilities, accuracy measures, legal advice or a compliance test. Reference organizations do not endorse the scores.",
  "",
  "## Calculation",
  "",
  "```text",
  "categoryScore = min(categoryCap, sum(unique matched rule weights))",
  "totalScore = min(100, sum(categoryScore))",
  "```",
  "",
  "Compound findings are included in their own category capped at 40. Every rule contributes at most once; up to three original spans can illustrate it. Rules are allocated weight in the stable order listed below; the UI displays base and applied weights. Repeated matches add no weight. Zero-point observations do not subtract from scores.",
  "",
  "## Levels",
  "",
  "| Score | Label |",
  "| --- | --- |",
  ...LEVELS.map((l) => `| ${l.min}–${l.max} | ${l.label} |`),
  "",
  "## Category caps",
  "",
  "| Mode | Category | Cap |",
  "| --- | --- | --- |",
  ...CATEGORIES.map((c) => `| ${c.mode} | ${c.label} | ${c.cap} |`),
  "",
  "## Active text rules",
  "",
  "| ID | Mode | Category | Finding | Kind | Severity | Weight | Rationale |",
  "| --- | --- | --- | --- | --- | --- | --- | --- |",
  ...[...SCAM_RULES, ...PRIVACY_RULES].map(
    (r) =>
      `| ${r.id} | ${r.mode} | ${r.category} | ${r.title} | ${r.kind} | ${r.severity} | ${r.weight} | ${r.reference} |`,
  ),
  "",
  "## Offline URL rules",
  "",
  "| ID | Condition | Weight |",
  "| --- | --- | --- |",
  "| U01 | Known shortener host: bit.ly, tinyurl.com, t.co, s.id, rb.gy, or fictional short.example (www prefix ignored) | 12 |",
  "| U02 | IPv4 or bracketed IPv6 hostname | 14 |",
  "| U03 | Punycode hostname containing xn-- | 10 |",
  "| U04 | Embedded username/password, more than five hostname labels, or URL length >220 | 12 |",
  "",
  "All use the links category cap of 22. Only http(s) and www forms are parsed. The URL constructor does not perform a network request. Reputation, redirects, DNS, TLS and destination content are not checked. Shorteners can be legitimate; international names are not inherently deceptive.",
  "",
  "## Compound rules",
  "",
  "| ID | Required signals | Additional context | Weight |",
  "| --- | --- | --- | --- |",
  ...COMPOUND_RULES.map(
    (r) =>
      `| ${r.id} | ${r.requires.join(" + ")} | ${r.id === "C03" ? "job/employment language within 180 original characters of fee evidence" : "supporting first spans within 600 original UTF-16 characters"} | ${r.weight} |`,
  ),
  "",
  "All compounds also require supporting first spans within 600 original UTF-16 characters. This avoids combining widely separated messages; it does not establish semantic relations.",
  "",
  "## Evidence and normalization",
  "",
  "NFKC normalization per Unicode code point, lowercase conversion, smart-apostrophe normalization and whitespace normalization map every normalized code unit back to an original UTF-16 range. `text.slice(start, end)` equals every evidence string. Offsets are zero-based, with an exclusive end. The highlighter rejects invalid ranges and merges overlap before rendering React text nodes.",
  "",
  "Basic clause-aware negation suppresses many positive patterns after not/never/jangan/tidak. Explicit negative restrictions and secrecy rules are intentionally handled separately. This is a bounded heuristic, not natural-language understanding. Quotation, obfuscation, complex negation and transliteration can fail.",
  "",
  "## Privacy coverage",
  "",
  "Nine wording checks run independently of concern scoring: collection, sharing, tracking, retention, control, changes, usage, transfers, purpose. Missing topics carry zero points and no invented evidence. Retention wording without a numeric period or recognized criteria is marked unclear; broad purpose wording is marked unclear. Recognized wording does not establish completeness. In excerpt mode, absent categories explicitly refer users to the full policy.",
  "",
  "## Example calculation",
  "",
  "`Please send your OTP immediately.` produces S01 urgency 12 + S03 secret request 28 + C01 compound 15 = **55**, elevated concern. No rule repetition changes that score.",
  "",
  "## Investigation workspace totals",
  "",
  "The Score breakdown reads `CategoryScore.score`, where category caps have already been applied. It sums those category contributions exactly once, including the combined-signals category. It displays `AnalysisResult.score` as the final score; it does not calculate a replacement risk assessment.",
  "",
  `For the bundled bank example, the actual rule-weight total is ${cappedDemo.rawTotal}; category caps remove ${cappedDemo.categoryReduction}, leaving ${cappedDemo.totalBeforeCap} before the overall cap. Combined signals contribute ${cappedDemo.compoundContribution} within that total. The maximum is ${cappedDemo.maximum}, the overall cap removes ${cappedDemo.overallReduction}, and the final score is ${cappedDemo.finalScore}. These documentation values are generated from the engine; no example total is hardcoded in the interface.`,
  "",
  "Category bars represent applied points relative to that category's cap, never a probability. Per-rule technical details expose base/applied weights and original offsets. Missing disclosures remain independent of these totals. Engine version, weights, thresholds and rules were unchanged by the UI refinement.",
  "",
  "## Bundled examples (computed by this script)",
  "",
  "| Example | Mode | Scope | Score | Weighted findings |",
  "| --- | --- | --- | --- | --- |",
  ...EXAMPLES.map((ex) => {
    const r = analyze(ex);
    return `| ${ex.title} | ${ex.mode} | ${r.scope} | ${r.score ?? r.status} | ${r.findings.filter((f) => f.weight > 0).length} |`;
  }),
  "",
  "## Conceptual sources",
  "",
  "- [FTC: How to avoid a scam](https://consumer.ftc.gov/articles/how-avoid-scam)",
  "- [FTC: Recognize and avoid phishing](https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams)",
  "- [ICO: What privacy information should we provide?](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-privacy-information-should-we-provide/)",
  "",
  "FTC guidance informs pressure, impersonation, financial and secret-request patterns. ICO transparency concepts inform disclosure topics, retention and user-control wording. Privacy concern weights, secrecy heuristics, compound weights, URL parsing choices and all numerical scores are original prototype decisions. See the source modules for exact executable patterns.",
  "",
];
writeFileSync("docs/SCORING.md", lines.join("\n"));
console.log(
  "Updated docs/SCORING.md from active rules and actual example results.",
);
