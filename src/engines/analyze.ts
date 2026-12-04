import type {
  AnalysisInput,
  AnalysisResult,
  RiskIndicator,
} from "../types/analysis";
import {
  CATEGORIES,
  ENGINE_VERSION,
  LEVELS,
  MAX_INPUT_LENGTH,
  MIN_INPUT_LENGTH,
} from "../rules/categories";
import { SCAM_RULES } from "../rules/scam";
import { PRIVACY_RULES } from "../rules/privacy";
import { matchRules } from "./shared/match";
import { detectLanguage, normalizeText } from "./shared/text";
import { analyzeUrls } from "./scam/urls";
import { compoundFindings } from "./scam/compounds";
import { disclosureCoverage } from "./privacy/coverage";
import { messageRelevant, privacyRelevant } from "./shared/relevance";
import { contextualizeReports, REPORTED_ACTION } from "./scam/reported";

export function scoreFindings(
  findings: RiskIndicator[],
  mode: AnalysisInput["mode"],
) {
  const categories = CATEGORIES.filter(
    (c) => c.mode === mode || c.mode === "both",
  ).map((category) => {
    const group = findings.filter((f) => f.category === category.id);
    let used = 0;
    for (const finding of group) {
      finding.appliedWeight = Math.min(
        finding.weight,
        Math.max(0, category.cap - used),
      );
      used += finding.appliedWeight;
    }
    return {
      ...category,
      score: used,
      rawScore: group.reduce((s, f) => s + f.weight, 0),
      count: group.length,
    };
  });
  return {
    score: Math.min(
      100,
      categories.reduce((s, c) => s + c.score, 0),
    ),
    categories,
  };
}

export function analyze(input: AnalysisInput): AnalysisResult {
  const { text, mode } = input;
  const scope = input.scope ?? "full";
  const base: AnalysisResult = {
    engineVersion: ENGINE_VERSION,
    mode,
    scope,
    status: "complete",
    originalText: text,
    score: null,
    level: "More context needed",
    summary: "",
    findings: [],
    categories: [],
    coverage: [],
    actions: [],
    language: "unknown",
    limitations: [
      "This is a rule-based reading aid. It can miss deceptive language and flag legitimate messages.",
      "Scores measure matched indicators, not the probability of fraud, legal compliance or overall safety.",
      mode === "scam"
        ? "Sender identity and link destinations are not verified. Links are never visited."
        : "Policy wording does not verify actual practices. This is not legal advice.",
    ],
  };
  if (!text.trim())
    return {
      ...base,
      status: "empty",
      summary: "Paste some text or choose an example to begin.",
    };
  if (text.length > MAX_INPUT_LENGTH)
    return {
      ...base,
      status: "too-long",
      summary: `Use up to ${MAX_INPUT_LENGTH.toLocaleString("en-US")} characters. Split longer documents into excerpts.`,
    };
  const words = text.match(/[\p{L}]+/gu) ?? [];
  const normalized = normalizeText(text).text;
  const language = detectLanguage(normalized);
  const briefRequest =
    words.length >= 3 &&
    text.trim().length >= 12 &&
    (language !== "unknown" ||
      /\b(?:send|share|kirim(?:kan)?|bagikan)\b.{0,30}\b(?:otp|password|kata sandi|kode)\b/iu.test(
        text,
      ));
  if (
    (!briefRequest &&
      (text.trim().length < MIN_INPUT_LENGTH || words.length < 4)) ||
    new Set(words.map((w) => w.toLowerCase())).size < 3
  )
    return {
      ...base,
      status: "too-short",
      summary:
        "There is too little context. Include a complete message or a few policy sentences (at least 20 characters and four words).",
    };
  let findings = matchRules(text, mode === "scam" ? SCAM_RULES : PRIVACY_RULES);
  if (mode === "scam") {
    findings.push(...analyzeUrls(text));
    findings = contextualizeReports(findings, text);
    findings.push(
      ...compoundFindings(
        findings.filter((f) => f.weight > 0),
        text,
      ),
    );
  }
  const relevant =
    mode === "privacy"
      ? privacyRelevant(normalized)
      : messageRelevant(normalized);
  if (language === "unknown" && !relevant && !findings.length)
    return {
      ...base,
      status: "unsupported",
      summary:
        "Supported-language context could not be established. English and Indonesian rules cannot reliably assess this input.",
    };
  const partialAnalysis = language === "unknown";
  const coverage = mode === "privacy" ? disclosureCoverage(text, scope) : [];
  if (
    mode === "privacy" &&
    !relevant &&
    findings.length === 0 &&
    coverage.every((c) => c.status === "not-detected")
  )
    return {
      ...base,
      status: "insufficient",
      language,
      summary:
        "This text does not provide recognizable privacy-policy context. Paste a clause describing how personal information is handled.",
    };
  const { score, categories } = scoreFindings(findings, mode);
  const level =
    LEVELS.find((l) => score >= l.min && score <= l.max)?.label ??
    LEVELS[0].label;
  const actions = new Map(
    findings.filter((f) => f.weight > 0).map((f) => [f.action.id, f.action]),
  );
  if (!actions.size && findings.some((f) => f.context === "reported"))
    actions.set("reported", REPORTED_ACTION);
  if (!actions.size)
    actions.set("review", {
      id: "review",
      text:
        mode === "scam"
          ? "If the message is unexpected, confirm it through an official channel before acting. Few detected indicators do not establish safety."
          : "Review the complete policy and available privacy settings. Few matched concerns do not establish good practices.",
      priority: 3,
    });
  if (mode === "privacy") {
    if (coverage.some((c) => c.status !== "detected"))
      actions.set("coverage", {
        id: "coverage",
        text:
          scope === "excerpt"
            ? "Read the full policy for sections absent from this excerpt before drawing conclusions."
            : "Review sections marked not detected or unclear; ask the provider about anything important to you.",
        priority: 4,
      });
    base.limitations.push(
      scope === "excerpt"
        ? "Excerpt mode: absent categories may be covered elsewhere. They do not add to the score."
        : "Disclosure coverage is a wording check, separate from the concern score; missing topics add no points.",
    );
  }
  if (partialAnalysis)
    base.limitations.push(
      "Only recognizable English/Indonesian fragments were inspected. Language is uncertain; this is a partial analysis and may miss the surrounding meaning.",
    );
  return {
    ...base,
    status: "complete",
    language,
    partialAnalysis,
    score,
    level,
    findings,
    categories,
    coverage,
    actions: [...actions.values()].sort(
      (a, b) => a.priority - b.priority || a.id.localeCompare(b.id, "en"),
    ),
    summary:
      score === 0
        ? "No weighted concerns matched the available rules. This does not establish safety; context and independent verification still matter."
        : mode === "scam"
          ? "The message contains patterns worth checking before you respond, share information or send money."
          : "The text contains clauses worth a closer read. Consider the purpose, safeguards and choices available to you.",
  };
}
