import type { AnalysisResult, RiskIndicator } from "../types/analysis";
import { LEVELS } from "../rules/categories";
import type { Locale } from "./messages";
import { translate } from "./translate";
import {
  categoryNames,
  coverageNames,
  coverageDetails,
  idRules,
  type RuleId,
} from "./rules";

export function ruleTitle(
  locale: Locale,
  id: string,
  original: string,
): string {
  if (!(id in idRules)) {
    if (import.meta.env.DEV) throw new Error(`Missing rule translation: ${id}`);
    return original;
  }
  return locale === "id" ? idRules[id as RuleId].title : original;
}
export function categoryLabel(
  locale: Locale,
  id: string,
  original: string,
): string {
  if (!(id in categoryNames)) {
    if (import.meta.env.DEV)
      throw new Error(`Missing category translation: ${id}`);
    return original;
  }
  return locale === "id"
    ? categoryNames[id as keyof typeof categoryNames]
    : original;
}
export function levelLabel(
  result: Pick<AnalysisResult, "level" | "status"> &
    Partial<Pick<AnalysisResult, "score">>,
  locale: Locale,
): string {
  if (result.status === "complete" && result.score === 0)
    return translate(locale, "level.zero");
  const index = LEVELS.findIndex((l) => l.label === result.level);
  const keys = [
    "level.few",
    "level.some",
    "level.elevated",
    "level.high",
  ] as const;
  return translate(
    locale,
    result.status === "complete" && index >= 0
      ? (keys[index] ?? "level.context")
      : "level.context",
  );
}
export function findingLabel(finding: RiskIndicator, locale: Locale): string {
  return translate(
    locale,
    finding.kind === "protective"
      ? "finding.protective"
      : finding.kind === "reported"
        ? "finding.reported"
        : finding.kind === "disclosed"
          ? "finding.disclosed"
          : `finding.${finding.severity}`,
  );
}

/** Narrow presentation adapter. Never store this copy in the analyzer session or
 * pass it back to the engine/mascot classifier. Numeric values, IDs, original
 * text, evidence objects and UTF-16 offsets retain their engine values. */
export function localizeResult(
  raw: AnalysisResult,
  locale: Locale,
): AnalysisResult {
  const t = (key: Parameters<typeof translate>[1]) => translate(locale, key);
  const findings = raw.findings.map((finding) => {
    const title = ruleTitle(locale, finding.ruleId, finding.title);
    const copy = idRules[finding.ruleId as RuleId];
    return locale === "en" || !copy
      ? finding
      : {
          ...finding,
          title,
          explanation:
            finding.context === "reported"
              ? t("finding.reportedExplanation") + " " + copy.explanation
              : copy.explanation,
          action: {
            ...finding.action,
            text:
              finding.context === "reported"
                ? t("action.reported")
                : copy.action,
          },
        };
  });
  return {
    ...raw,
    level: levelLabel(raw, locale),
    summary: t(
      raw.status !== "complete"
        ? `summary.${raw.status}`
        : raw.score === 0
          ? "summary.zero"
          : `summary.${raw.mode}`,
    ),
    findings,
    categories: raw.categories.map((category) => ({
      ...category,
      label: categoryLabel(locale, category.id, category.label),
    })),
    coverage: raw.coverage.map((coverage) => {
      if (!(coverage.id in coverageNames) && import.meta.env.DEV)
        throw new Error(`Missing coverage translation: ${coverage.id}`);
      return locale === "en"
        ? coverage
        : {
            ...coverage,
            label: coverageNames[coverage.id as keyof typeof coverageNames],
            detail:
              coverageDetails[
                coverage.status === "not-detected" ? raw.scope : coverage.status
              ],
          };
    }),
    actions: raw.actions.map((action) => {
      // The engine's Map retains the last weighted finding for a shared action.
      // Resolve by stable IDs instead of reverse-translating English prose.
      const source = [...findings]
        .reverse()
        .find(
          (finding) => finding.weight > 0 && finding.action.id === action.id,
        );
      if (source) return { ...action, text: source.action.text };
      if (action.id === "review")
        return { ...action, text: t(`action.review.${raw.mode}`) };
      if (action.id === "reported")
        return { ...action, text: t("action.reported") };
      if (action.id === "coverage")
        return { ...action, text: t(`action.coverage.${raw.scope}`) };
      if (import.meta.env.DEV)
        throw new Error(`Missing action translation: ${action.id}`);
      return action;
    }),
    limitations: [
      t("limit.rules"),
      t("limit.score"),
      t(`limit.${raw.mode}`),
      ...(raw.mode === "privacy" ? [t(`limit.${raw.scope}`)] : []),
      ...(raw.partialAnalysis ? [t("limit.partial")] : []),
    ],
  };
}
