import { readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { analyze } from "../src/engines/analyze";
import type { AnalysisInput } from "../src/types/analysis";
import { conceptRules } from "../evaluation/concepts";
interface EvaluationCase extends AnalysisInput {
  id: string;
  accepted: boolean;
  expectedConcepts: string[];
  maxScore?: number;
  minScore?: number;
}
const [
  source,
  destination,
  manifestPath = "evaluation/implementation-final.json",
] = process.argv.slice(2);
if (!source || !destination)
  throw new Error("Usage: tsx scripts/evaluate.ts input.json output.json");
let freezeSha256: string | undefined;
if (source.endsWith("holdout-v1.json")) {
  const digest = (value: Buffer | string) =>
    createHash("sha256").update(value).digest("hex");
  const expected = readFileSync("evaluation/holdout-v1.sha256", "utf8").split(
    /\s/,
  )[0];
  if (digest(readFileSync(source)) !== expected)
    throw new Error("Frozen holdout hash mismatch");
  const manifest = readFileSync(manifestPath, "utf8");
  const freeze = JSON.parse(manifest) as {
    files: { path: string; sha256: string }[];
  };
  for (const file of freeze.files)
    if (digest(readFileSync(file.path)) !== file.sha256)
      throw new Error(`Implementation changed after freeze: ${file.path}`);
  freezeSha256 = digest(manifest);
}
const data = JSON.parse(readFileSync(source, "utf8")) as {
  kind: string;
  cases: EvaluationCase[];
};
const rows = data.cases.map((c) => {
  const r = analyze(c);
  const detected = Object.entries(conceptRules)
    .filter(([, ids]) => r.findings.some((f) => ids.includes(f.ruleId)))
    .map(([concept]) => concept);
  if (
    r.findings.some((f) => (f as { context?: string }).context === "reported")
  )
    detected.push("reported-context");
  const missed = c.expectedConcepts.filter(
    (concept) => !detected.includes(concept),
  );
  return {
    id: c.id,
    status: r.status,
    accepted: r.status === "complete",
    language: r.language,
    score: r.score,
    level: r.level,
    expectedConcepts: c.expectedConcepts,
    detectedConcepts: detected,
    missedConcepts: missed,
    acceptanceCorrect: c.accepted === (r.status === "complete"),
    ceilingCorrect:
      c.maxScore === undefined || (r.score !== null && r.score <= c.maxScore),
    floorCorrect:
      c.minScore === undefined || (r.score !== null && r.score >= c.minScore),
    findings: r.findings.map((f) => ({
      id: f.ruleId,
      kind: f.kind,
      weight: f.weight,
      appliedWeight: f.appliedWeight,
      evidence: f.evidence,
      action: f.action,
    })),
    coverage: r.coverage.map((t) => ({ id: t.id, status: t.status })),
    actions: r.actions,
    summary: r.summary,
  };
});
writeFileSync(
  destination,
  JSON.stringify(
    {
      engineVersion: analyze({ text: "", mode: "scam" }).engineVersion,
      kind: data.kind,
      freezeSha256,
      total: rows.length,
      accepted: rows.filter((r) => r.accepted).length,
      rejected: rows.filter((r) => !r.accepted).length,
      missedConceptCount: rows.reduce((n, r) => n + r.missedConcepts.length, 0),
      rows,
    },
    null,
    2,
  ) + "\n",
);
console.log(
  JSON.stringify(
    rows.map((r) => ({
      id: r.id,
      status: r.status,
      score: r.score,
      ids: r.findings.map((f) => f.id),
    })),
  ),
);
