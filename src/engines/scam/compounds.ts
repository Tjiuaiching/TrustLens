import type { RiskIndicator } from "../../types/analysis";

export const COMPOUND_RULES = [
  {
    id: "C01",
    title: "Urgency paired with a secret request",
    requires: ["S01", "S03"],
    weight: 15,
  },
  {
    id: "C02",
    title: "Consequences paired with a link request",
    requires: ["S02", "S09"],
    weight: 12,
  },
  {
    id: "C03",
    title: "Job offer paired with an advance fee",
    requires: ["S05"],
    weight: 15,
    context:
      /\b(?:job|employment|hired|recruitment|onboarding|salary|staff|staf|work|bekerja|pekerjaan|lowongan|diterima bekerja|rekrutmen|akun kerja|gaji)\b/iu,
  },
  {
    id: "C04",
    title: "Authority claim paired with a secret request",
    requires: ["S08", "S03"],
    weight: 15,
  },
];

export function compoundFindings(
  findings: RiskIndicator[],
  text: string,
): RiskIndicator[] {
  return COMPOUND_RULES.flatMap((rule) => {
    const sources = rule.requires.map((id) =>
      findings.find((f) => f.ruleId === id),
    );
    if (
      sources.some((f) => !f) ||
      (rule.context && !rule.context.test(text.normalize("NFKC")))
    )
      return [];
    const unique = new Map(
      sources
        .flatMap((f) => f?.evidence ?? [])
        .map((e) => [`${e.start}:${e.end}`, e]),
    );
    // A distant mention of a job should not combine with an unrelated fee clause.
    if (
      rule.context &&
      !sources.some((f) =>
        f?.evidence.some((e) =>
          rule.context.test(
            text
              .slice(Math.max(0, e.start - 180), e.end + 180)
              .normalize("NFKC"),
          ),
        ),
      )
    )
      return [];
    // Avoid combining signals from unrelated parts of long pasted threads.
    const anchors = sources.map((f) => f?.evidence[0]?.start ?? 0);
    if (Math.max(...anchors) - Math.min(...anchors) > 600) return [];
    return [
      {
        id: rule.id,
        ruleId: rule.id,
        category: "compound",
        title: rule.title,
        severity: "high" as const,
        explanation:
          "These nearby signals reinforce one another. This additional heuristic weight is a prototype design choice, not a fraud probability.",
        kind: "compound" as const,
        weight: rule.weight,
        appliedWeight: 0,
        evidence: [...unique.values()],
        action: {
          id: "verify",
          text: "Verify the message using a phone number or app you already know is official. Avoid contact details supplied in the message.",
          priority: 2,
        },
      },
    ];
  });
}
