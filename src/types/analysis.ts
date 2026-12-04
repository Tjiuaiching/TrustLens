export type AnalysisMode = "scam" | "privacy";
export type Severity = "high" | "medium" | "low" | "info";
export type FindingKind =
  | "indicator"
  | "concern"
  | "disclosed"
  | "protective"
  | "reported"
  | "compound";
export type AnalysisStatus =
  | "complete"
  | "empty"
  | "too-short"
  | "too-long"
  | "unsupported"
  | "insufficient";
export interface AnalysisInput {
  text: string;
  mode: AnalysisMode;
  scope?: "full" | "excerpt";
}
export interface Evidence {
  text: string;
  start: number;
  end: number;
}
export interface RiskCategory {
  id: string;
  label: string;
  cap: number;
  mode: AnalysisMode | "both";
}
export interface RecommendedAction {
  id: string;
  text: string;
  priority: number;
}
export interface RiskIndicator {
  context?: "reported";
  sourceWeight?: number;
  id: string;
  ruleId: string;
  category: string;
  title: string;
  explanation: string;
  severity: Severity;
  kind: FindingKind;
  weight: number;
  appliedWeight: number;
  evidence: Evidence[];
  action: RecommendedAction;
}
export interface AnalysisCoverage {
  id: string;
  label: string;
  status: "detected" | "not-detected" | "unclear";
  detail: string;
  evidence: Evidence[];
}
export interface RuleMatchContext {
  /** Normalized UTF-16 positions for conditions only; evidence uses original offsets. */
  text: string;
  start: number;
  end: number;
}
export interface RiskRule {
  id: string;
  mode: AnalysisMode;
  category: string;
  title: string;
  explanation: string;
  severity: Severity;
  weight: number;
  kind: FindingKind;
  patterns: RegExp[];
  action: RecommendedAction;
  reference: "ftc" | "ico" | "prototype";
  skipNegated?: boolean;
  contextRadius?: number;
  condition?: (
    context: string,
    match: string,
    location?: RuleMatchContext,
  ) => boolean;
}
export interface CategoryScore extends RiskCategory {
  score: number;
  rawScore: number;
  count: number;
}
export interface AnalysisResult {
  partialAnalysis?: boolean;
  engineVersion: string;
  mode: AnalysisMode;
  scope: "full" | "excerpt";
  status: AnalysisStatus;
  originalText: string;
  score: number | null;
  level: string;
  summary: string;
  findings: RiskIndicator[];
  categories: CategoryScore[];
  coverage: AnalysisCoverage[];
  actions: RecommendedAction[];
  limitations: string[];
  language: "en" | "id" | "mixed" | "unknown";
}
