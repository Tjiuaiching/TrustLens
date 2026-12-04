import { describe, expect, it } from "vitest";
import { analyze } from "../engines/analyze";
import { analyzeUrls } from "../engines/scam/urls";
import { COMPOUND_RULES } from "../engines/scam/compounds";
import { DISCLOSURES } from "../engines/privacy/coverage";
import { SCAM_RULES } from "../rules/scam";
import { PRIVACY_RULES } from "../rules/privacy";
import { CATEGORIES, LEVELS } from "../rules/categories";
import { EXAMPLES } from "../data/examples";
import { MASCOT } from "../utils/mascot";
import {
  catalog,
  formatNumber,
  translate,
  type TranslationKey,
} from "../i18n/translate";
import { idRules, categoryNames, coverageNames, RULE_IDS } from "../i18n/rules";
import {
  categoryLabel,
  levelLabel,
  localizeResult,
  ruleTitle,
} from "../i18n/presentation";
import type { RiskIndicator } from "../types/analysis";

const bank = EXAMPLES.find((e) => e.id === "bank")!;
const base = analyze(bank);
const urlFindings = analyzeUrls(
  "https://short.example/a https://127.0.0.1/a https://xn--bcher-kva.example/ https://user:secret@example.test/a",
);
const compoundFindings = [
  ...base.findings.filter((f) => f.kind === "compound"),
  ...analyze(EXAMPLES.find((e) => e.id === "job")!).findings.filter(
    (f) => f.kind === "compound",
  ),
];
const allFindings: RiskIndicator[] = [
  ...[...SCAM_RULES, ...PRIVACY_RULES].map((rule) => ({
    ...rule,
    ruleId: rule.id,
    appliedWeight: rule.weight,
    evidence: [{ text: "Original clue 🐾", start: 2, end: 18 }],
  })),
  ...urlFindings,
  ...compoundFindings,
];

describe("typed bilingual catalog", () => {
  it("contains both nonempty languages and matching interpolation parameters for every key", () => {
    expect(Object.keys(catalog).length).toBeGreaterThan(290);
    for (const [key, pair] of Object.entries(catalog)) {
      expect(Object.keys(pair).sort(), key).toEqual(["en", "id"]);
      for (const value of Object.values(pair))
        expect(value.trim().length, key).toBeGreaterThan(0);
      const parameters = (value: string) =>
        [...value.matchAll(/\{(\w+)\}/gu)].map((m) => m[1]).sort();
      expect(parameters(pair.id), key).toEqual(parameters(pair.en));
    }
  });
  it("detects missing keys and parameters rather than silently displaying English", () => {
    expect(() => translate("id", "missing" as TranslationKey)).toThrow(
      "Missing translation",
    );
    expect(() => translate("id", "filter.count")).toThrow(
      "Missing translation parameter",
    );
    expect(() => ruleTitle("id", "S99", "Unknown")).toThrow(
      "Missing rule translation",
    );
    expect(() => categoryLabel("id", "unknown", "Unknown")).toThrow(
      "Missing category translation",
    );
  });
  it("covers every active rule, category, coverage topic and bundled example title by stable ID", () => {
    expect([...new Set(allFindings.map((f) => f.ruleId))].sort()).toEqual(
      [...RULE_IDS].sort(),
    );
    expect(Object.keys(idRules).sort()).toEqual(
      [...SCAM_RULES, ...PRIVACY_RULES, ...COMPOUND_RULES, ...urlFindings]
        .map((r) => r.id)
        .sort(),
    );
    expect(Object.keys(categoryNames).sort()).toEqual(
      CATEGORIES.map((c) => c.id).sort(),
    );
    expect(Object.keys(coverageNames).sort()).toEqual(
      DISCLOSURES.map((c) => c.id).sort(),
    );
    for (const e of EXAMPLES) expect(catalog).toHaveProperty(`example.${e.id}`);
  });
  it("formats counts for the selected interface locale", () => {
    expect(formatNumber("en", 100000)).toBe("100,000");
    expect(formatNumber("id", 100000)).toBe("100.000");
  });
});

describe("rule and result presentation", () => {
  it.each(allFindings)(
    "localizes $ruleId title, explanation and recommendation without altering evidence",
    (finding) => {
      const raw = {
        ...base,
        findings: [finding],
        actions: finding.weight > 0 ? [finding.action] : [],
      };
      const before = JSON.stringify(raw);
      const id = localizeResult(raw, "id");
      expect(id.findings[0]?.title).not.toBe(finding.title);
      expect(id.findings[0]?.explanation).not.toBe(finding.explanation);
      expect(id.findings[0]?.action.text).not.toBe(finding.action.text);
      expect(id.findings[0]?.evidence).toBe(finding.evidence);
      expect(id.findings[0]?.ruleId).toBe(finding.ruleId);
      expect(id.findings[0]?.weight).toBe(finding.weight);
      expect(id.findings[0]?.appliedWeight).toBe(finding.appliedWeight);
      if (finding.weight > 0)
        expect(id.actions[0]?.text).toBe(id.findings[0]?.action.text);
      expect(JSON.stringify(raw)).toBe(before);
      expect(localizeResult(raw, "en").findings).toEqual(raw.findings);
    },
  );
  it.each(EXAMPLES)(
    "preserves all assessment data for $id in both interfaces",
    (example) => {
      const raw = analyze(example);
      const before = JSON.stringify(raw);
      for (const locale of ["en", "id"] as const) {
        const localized = localizeResult(raw, locale);
        expect(localized.score).toBe(raw.score);
        expect(localized.originalText).toBe(example.text);
        expect(localized.language).toBe(raw.language);
        expect(localized.scope).toBe(raw.scope);
        expect(localized.status).toBe(raw.status);
        expect(localized.engineVersion).toBe(raw.engineVersion);
        expect(
          localized.findings.map(
            ({
              id,
              ruleId,
              category,
              severity,
              kind,
              evidence,
              weight,
              appliedWeight,
            }) => ({
              id,
              ruleId,
              category,
              severity,
              kind,
              evidence,
              weight,
              appliedWeight,
            }),
          ),
        ).toEqual(
          raw.findings.map(
            ({
              id,
              ruleId,
              category,
              severity,
              kind,
              evidence,
              weight,
              appliedWeight,
            }) => ({
              id,
              ruleId,
              category,
              severity,
              kind,
              evidence,
              weight,
              appliedWeight,
            }),
          ),
        );
        expect(
          localized.actions.map(({ id, priority }) => ({ id, priority })),
        ).toEqual(raw.actions.map(({ id, priority }) => ({ id, priority })));
        expect(
          localized.categories.map(
            ({ id, mode, cap, score, rawScore, count }) => ({
              id,
              mode,
              cap,
              score,
              rawScore,
              count,
            }),
          ),
        ).toEqual(
          raw.categories.map(({ id, mode, cap, score, rawScore, count }) => ({
            id,
            mode,
            cap,
            score,
            rawScore,
            count,
          })),
        );
        expect(
          localized.coverage.map(({ id, status, evidence }) => ({
            id,
            status,
            evidence,
          })),
        ).toEqual(
          raw.coverage.map(({ id, status, evidence }) => ({
            id,
            status,
            evidence,
          })),
        );
      }
      expect(JSON.stringify(raw)).toBe(before);
    },
  );
  it.each(LEVELS)(
    "localizes $label without changing the classification thresholds",
    (level) => {
      expect(levelLabel({ level: level.label, status: "complete" }, "en")).toBe(
        level.label,
      );
      expect(
        levelLabel({ level: level.label, status: "complete" }, "id"),
      ).not.toMatch(/aman|terbukti penipuan/iu);
      expect(
        levelLabel({ level: level.label, status: "complete" }, "id"),
      ).not.toBe(level.label);
    },
  );
  it("localizes inadequate-context states, summaries and limitations", () => {
    const cases = [
      analyze({ text: "", mode: "scam" }),
      analyze({ text: "help", mode: "scam" }),
      analyze({ text: "a".repeat(100001), mode: "scam" }),
      analyze({ text: "これは日本語の文章です。これは例です。", mode: "scam" }),
      analyze({
        text: "Please review this ordinary message before sending a reply.",
        mode: "privacy",
      }),
    ];
    for (const raw of cases) {
      expect(raw.status).not.toBe("complete");
      const id = localizeResult(raw, "id");
      expect(id.summary).not.toBe(raw.summary);
      expect(id.level).toBe("Informasi belum mencukupi");
      expect(id.score).toBeNull();
      expect(id.limitations.every((l) => !raw.limitations.includes(l))).toBe(
        true,
      );
    }
  });
  it("resolves a shared action to the engine’s last weighted rule, including distinct control actions", () => {
    const raw = analyze({
      mode: "privacy",
      text: "You can delete your data. You cannot delete your data. We may change this policy without notice.",
    });
    expect(raw.findings.map((f) => f.ruleId)).toContain("P10");
    expect(
      localizeResult(raw, "id").actions.find((a) => a.id === "control")?.text,
    ).toBe(idRules.P10.action);
  });
  it("localizes the default review and full/excerpt coverage actions", () => {
    for (const scope of ["full", "excerpt"] as const) {
      const raw = analyze({
        mode: "privacy",
        scope,
        text: "We collect your name and email to provide the service.",
      });
      const id = localizeResult(raw, "id");
      expect(id.actions.map((a) => a.text)).toEqual([
        translate("id", "action.review.privacy"),
        translate("id", `action.coverage.${scope}`),
      ]);
      expect(id.coverage).toHaveLength(9);
      for (let index = 0; index < 9; index++) {
        expect(id.coverage[index]?.label).not.toBe(raw.coverage[index]?.label);
        expect(id.coverage[index]?.detail).not.toBe(
          raw.coverage[index]?.detail,
        );
      }
    }
  });
  it.each(Object.keys(MASCOT) as (keyof typeof MASCOT)[])(
    "provides localized dialogue for Sherpaw’s %s state",
    (state) => {
      expect(translate("en", `mascot.${state}`)).toBe(MASCOT[state].dialogue);
      expect(translate("id", `mascot.${state}`)).not.toBe(
        MASCOT[state].dialogue,
      );
      expect(translate("id", `mascot.${state}`)).not.toMatch(
        /aman|pasti penipuan/iu,
      );
    },
  );
});
