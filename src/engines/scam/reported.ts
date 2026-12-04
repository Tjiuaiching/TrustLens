import type { RiskIndicator } from "../../types/analysis";
import { normalizeText } from "../shared/text";

export const REPORTED_ACTION = {
  id: "reported",
  text: "This appears to describe someone else's request or an educational example. Review the pattern in context; if you receive a similar request, verify it independently before acting.",
  priority: 3,
};
/** Local attribution only: a report in one sentence never suppresses a later request. */
function reportedAt(text: string, start: number): boolean {
  const before = normalizeText(
    text.slice(Math.max(0, start - 240), start),
  ).text;
  const clause =
    before
      .split(/[.!?](?:\s|$)|\b(?:separately|now you|sekarang anda)\b/u)
      .at(-1) ?? "";
  return /\b(?:training example|educational example|contoh (?:pesan|penipuan)|(?:my friend|a victim|he|she|temanku|teman saya|korban|dia)[^.!?]{0,55}(?:was told|received|reported|diminta|disuruh)|(?:scammer|penipu|pelakunya)[^.!?]{0,45}(?:said|told|bilang|meminta|menyuruh))[^.!?]{0,180}$/u.test(
    clause,
  );
}
export function contextualizeReports(
  findings: RiskIndicator[],
  text: string,
): RiskIndicator[] {
  return findings.map((f) => {
    const active = f.evidence.filter((e) => !reportedAt(text, e.start));
    if (active.length) return { ...f, evidence: active };
    return {
      ...f,
      sourceWeight: f.weight,
      weight: 0,
      severity: "info",
      kind: "reported",
      context: "reported",
      explanation:
        "This pattern appears in locally attributed or educational wording, so it is shown without concern points. Context interpretation is limited. " +
        f.explanation,
      action: REPORTED_ACTION,
    };
  });
}
