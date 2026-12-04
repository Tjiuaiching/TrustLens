import type { RiskIndicator, RiskRule } from "../../types/analysis";
import { clauseAt, isNegated, normalizeText, originalEvidence } from "./text";

/** One finding per rule, with up to three distinct evidence spans. Repeats add no weight. */
export function matchRules(
  original: string,
  rules: RiskRule[],
): RiskIndicator[] {
  const normalized = normalizeText(original);
  const findings: RiskIndicator[] = [];
  for (const rule of rules) {
    const evidence = new Map<string, ReturnType<typeof originalEvidence>>();
    for (const pattern of rule.patterns) {
      const regex = new RegExp(
        pattern.source,
        pattern.flags.includes("g") ? pattern.flags : pattern.flags + "g",
      );
      for (const match of normalized.text.matchAll(regex)) {
        const context = clauseAt(
          normalized.text,
          match.index,
          match.index + match[0].length,
        );
        if (rule.skipNegated && isNegated(context.before, match[0])) continue;
        const conditionContext =
          rule.contextRadius === undefined
            ? context.whole
            : normalized.text.slice(
                Math.max(0, match.index - rule.contextRadius),
                match.index + match[0].length + rule.contextRadius,
              );
        if (
          rule.condition &&
          !rule.condition(conditionContext, match[0], {
            text: normalized.text,
            start: match.index,
            end: match.index + match[0].length,
          })
        )
          continue;
        const span = originalEvidence(
          original,
          normalized,
          match.index,
          match[0].length,
        );
        evidence.set(`${span.start}:${span.end}`, span);
        if (evidence.size >= 3) break;
      }
      if (evidence.size >= 3) break;
    }
    if (evidence.size)
      findings.push({
        id: rule.id,
        ruleId: rule.id,
        category: rule.category,
        title: rule.title,
        explanation: rule.explanation,
        severity: rule.severity,
        kind: rule.kind,
        weight: rule.weight,
        appliedWeight: 0,
        evidence: [...evidence.values()].sort((a, b) => a.start - b.start),
        action: rule.action,
      });
  }
  return findings;
}
