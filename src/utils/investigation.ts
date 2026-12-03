import type {
  AnalysisResult,
  RiskIndicator,
  Severity,
} from "../types/analysis";
export interface EvidenceSegment {
  text: string;
  start: number;
  end: number;
  findingIds: string[];
}
/** Keep every overlapping finding and every original character, without inventing spans. */
export function evidenceSegments(
  text: string,
  findings: RiskIndicator[],
): EvidenceSegment[] {
  const ranges = findings.flatMap((finding) =>
    finding.evidence
      .filter(
        (e) =>
          e.start >= 0 &&
          e.end <= text.length &&
          e.start < e.end &&
          text.slice(e.start, e.end) === e.text,
      )
      .map((e) => ({ ...e, id: finding.id })),
  );
  const boundaries = [
    ...new Set([0, text.length, ...ranges.flatMap((e) => [e.start, e.end])]),
  ].sort((a, b) => a - b);
  const segments: EvidenceSegment[] = [];
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i]!,
      end = boundaries[i + 1]!;
    const findingIds = [
      ...new Set(
        ranges.filter((e) => e.start <= start && e.end >= end).map((e) => e.id),
      ),
    ];
    const last = segments.at(-1);
    if (last && last.findingIds.join(" ") === findingIds.join(" ")) {
      last.end = end;
      last.text += text.slice(start, end);
    } else if (start !== end)
      segments.push({ text: text.slice(start, end), start, end, findingIds });
  }
  return segments;
}
const SEVERITY_ORDER: Record<Severity, number> = {
  high: 0,
  medium: 1,
  low: 2,
  info: 3,
};
export function orderedFindings(findings: RiskIndicator[]): RiskIndicator[] {
  return findings
    .map((finding, index) => ({ finding, index }))
    .sort(
      (a, b) =>
        Number(a.finding.weight === 0) - Number(b.finding.weight === 0) ||
        a.finding.action.priority - b.finding.action.priority ||
        SEVERITY_ORDER[a.finding.severity] -
          SEVERITY_ORDER[b.finding.severity] ||
        a.index - b.index,
    )
    .map((item) => item.finding);
}
export function filterFindings(
  findings: RiskIndicator[],
  category: string,
  severity: Severity | "all",
): RiskIndicator[] {
  return orderedFindings(findings).filter(
    (f) =>
      (category === "all" || f.category === category) &&
      (severity === "all" || f.severity === severity),
  );
}
/** Category totals already include category caps and combined signals exactly once. */
export function scoringTotals(result: AnalysisResult) {
  const totalBeforeCap = result.categories.reduce(
    (total, category) => total + category.score,
    0,
  );
  const rawTotal = result.categories.reduce(
    (total, category) => total + category.rawScore,
    0,
  );
  return {
    totalBeforeCap,
    rawTotal,
    categoryReduction: rawTotal - totalBeforeCap,
    compoundContribution:
      result.categories.find((c) => c.id === "compound")?.score ?? 0,
    overallReduction: totalBeforeCap - (result.score ?? 0),
    finalScore: result.score,
    maximum: 100,
  };
}
export function observationLabel(finding: RiskIndicator): string {
  if (finding.kind === "protective") return "Protective statement";
  if (finding.kind === "disclosed") return "Disclosed practice";
  return `${finding.severity.charAt(0).toUpperCase()}${finding.severity.slice(1)} concern`;
}
