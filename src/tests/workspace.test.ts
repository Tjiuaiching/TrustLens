import { describe, expect, it } from "vitest";
import { analyze } from "../engines/analyze";
import { EXAMPLES } from "../data/examples";
import {
  initialSessions,
  isStale,
  sessionReducer,
} from "../utils/analyzerSession";
import { MASCOT, mascotState } from "../utils/mascot";
import {
  evidenceSegments,
  filterFindings,
  scoringTotals,
} from "../utils/investigation";

const bank = EXAMPLES.find((e) => e.id === "bank")!;
const bankResult = analyze(bank);
describe("Sherpaw follows actual application and engine states", () => {
  it("starts sleepy for empty or whitespace input", () => {
    expect(mascotState({ text: " \n ", result: null })).toBe("empty");
  });
  it("investigates when there is unanalyzed input", () => {
    expect(mascotState({ text: bank.text, result: null })).toBe("ready");
  });
  it("uses pending only for a real pending state", () => {
    expect(mascotState({ text: bank.text, result: null, busy: true })).toBe(
      "pending",
    );
  });
  it("uses confused for actual insufficient context", () => {
    const r = analyze({ text: "Help!", mode: "scam" });
    expect(mascotState({ text: r.originalText, result: r })).toBe(
      "insufficient",
    );
  });
  it.each([
    {
      text: EXAMPLES.find((e) => e.id === "reminder")!.text,
      mode: "scam" as const,
      expected: "zero",
    },
    {
      text: "We share personal data with advertising partners. We collect precise location information to provide our service.",
      mode: "privacy" as const,
      expected: "some",
    },
    {
      text: "Please send your OTP immediately.",
      mode: "scam" as const,
      expected: "elevated",
    },
    { text: bank.text, mode: "scam" as const, expected: "high" },
  ])("maps the actual $expected classification", ({ text, mode, expected }) => {
    const r = analyze({ text, mode });
    expect(r.status).toBe("complete");
    expect(mascotState({ text, result: r })).toBe(expected);
  });
  it("prioritizes stale input over an old high-concern expression", () => {
    expect(
      mascotState({
        text: bank.text + " Edited.",
        result: bankResult,
        stale: true,
      }),
    ).toBe("stale");
  });
  it("resets with the intended next-case dialogue", () => {
    const state = mascotState({ text: "", result: null, wasReset: true });
    expect(state).toBe("reset");
    expect(MASCOT[state].pose).toBe("sleepy");
  });
  it("does not classify unrecognized context as safe", () => {
    const r = analyze({
      text: "Bonjour veuillez envoyer votre code de vérification maintenant merci beaucoup",
      mode: "scam",
    });
    expect(r.score).toBeNull();
    expect(mascotState({ text: r.originalText, result: r })).toBe(
      "insufficient",
    );
  });
});

describe("editor and analysis snapshot state", () => {
  it("keeps input, scope and result when entering the editor", () => {
    let s = initialSessions();
    s = sessionReducer(s, { mode: "scam", type: "example", example: bank });
    s = sessionReducer(s, {
      mode: "scam",
      type: "analyzed",
      result: bankResult,
    });
    s = sessionReducer(s, { mode: "scam", type: "edit" });
    expect(s.scam.text).toBe(bank.text);
    expect(s.scam.result).toBe(bankResult);
    expect(s.scam.view).toBe("editor");
    expect(isStale(s.scam)).toBe(false);
  });
  it("marks edited text stale but keeps exact original evidence separate", () => {
    let s = initialSessions();
    s = sessionReducer(s, { mode: "scam", type: "example", example: bank });
    s = sessionReducer(s, {
      mode: "scam",
      type: "analyzed",
      result: bankResult,
    });
    s = sessionReducer(s, {
      mode: "scam",
      type: "text",
      text: "Please review your monthly subscription in the official app.",
    });
    expect(isStale(s.scam)).toBe(true);
    expect(s.scam.result?.originalText).toBe(bank.text);
    expect(s.scam.result?.score).toBe(100);
  });
  it("recognizes when edits are reverted to the analyzed input", () => {
    let s = initialSessions();
    s = sessionReducer(s, { mode: "scam", type: "example", example: bank });
    s = sessionReducer(s, {
      mode: "scam",
      type: "analyzed",
      result: bankResult,
    });
    s = sessionReducer(s, { mode: "scam", type: "text", text: "changed" });
    s = sessionReducer(s, { mode: "scam", type: "text", text: bank.text });
    expect(isStale(s.scam)).toBe(false);
  });
  it("marks scope changes stale and clears them on real reanalysis", () => {
    const ex = EXAMPLES.find((e) => e.id === "transparent")!;
    let s = initialSessions();
    s = sessionReducer(s, { mode: "privacy", type: "example", example: ex });
    s = sessionReducer(s, {
      mode: "privacy",
      type: "analyzed",
      result: analyze(ex),
    });
    s = sessionReducer(s, { mode: "privacy", type: "scope", scope: "excerpt" });
    expect(isStale(s.privacy)).toBe(true);
    s = sessionReducer(s, {
      mode: "privacy",
      type: "analyzed",
      result: analyze({
        text: s.privacy.text,
        scope: "excerpt",
        mode: "privacy",
      }),
    });
    expect(isStale(s.privacy)).toBe(false);
    expect(s.privacy.result?.scope).toBe("excerpt");
  });
  it("starts fresh without discarding the other module's case", () => {
    let s = initialSessions();
    s = sessionReducer(s, { mode: "scam", type: "example", example: bank });
    s = sessionReducer(s, {
      mode: "privacy",
      type: "text",
      text: "We collect your email to provide the service.",
    });
    s = sessionReducer(s, { mode: "scam", type: "fresh" });
    expect(s.scam).toMatchObject({
      text: "",
      result: null,
      example: "",
      scope: "full",
      view: "editor",
      wasReset: true,
    });
    expect(s.privacy.text).toContain("collect");
  });
});

describe("interactive original evidence", () => {
  it("maps shared spans to every corresponding finding", () => {
    const segments = evidenceSegments(bank.text, bankResult.findings);
    const secret = segments.find((s) => s.text.includes("Send your OTP"));
    expect(secret?.findingIds).toEqual(
      expect.arrayContaining(["S03", "C01", "C04"]),
    );
    expect(segments.map((s) => s.text).join("")).toBe(bank.text);
  });
  it.each(EXAMPLES)("preserves all original characters for $title", (ex) => {
    const result = analyze(ex);
    const segments = evidenceSegments(ex.text, result.findings);
    expect(segments.map((s) => s.text).join("")).toBe(ex.text);
    for (const s of segments)
      expect(ex.text.slice(s.start, s.end)).toBe(s.text);
  });
  it("ignores invented or invalid evidence rather than highlighting it", () => {
    const finding = {
      ...bankResult.findings[0]!,
      evidence: [{ text: "invented", start: 0, end: 8 }],
    };
    expect(evidenceSegments("actual source text", [finding])).toEqual([
      { text: "actual source text", start: 0, end: 18, findingIds: [] },
    ]);
  });
  it("handles repeated, adjacent and overlapping evidence without duplication", () => {
    const base = bankResult.findings[0]!;
    const findings = [
      {
        ...base,
        id: "one",
        evidence: [
          { text: "abc", start: 0, end: 3 },
          { text: "abc", start: 0, end: 3 },
        ],
      },
      {
        ...base,
        id: "two",
        evidence: [
          { text: "bc", start: 1, end: 3 },
          { text: "d", start: 3, end: 4 },
        ],
      },
    ];
    expect(evidenceSegments("abcde", findings)).toEqual([
      { text: "a", start: 0, end: 1, findingIds: ["one"] },
      { text: "bc", start: 1, end: 3, findingIds: ["one", "two"] },
      { text: "d", start: 3, end: 4, findingIds: ["two"] },
      { text: "e", start: 4, end: 5, findingIds: [] },
    ]);
  });
  it("keeps Unicode, line breaks and long URLs intact", () => {
    const text =
      "🔎 Please send your ＯＴＰ immediately.\nhttps://127.0.0.1/" +
      "x".repeat(350);
    const r = analyze({ text, mode: "scam" });
    expect(
      evidenceSegments(text, r.findings)
        .map((s) => s.text)
        .join(""),
    ).toBe(text);
  });
  it("keeps long policy input intact without manufacturing additional findings", () => {
    const text = "We collect your email to provide our service. ".repeat(800);
    const r = analyze({ text, mode: "privacy" });
    expect(text.length).toBeGreaterThan(30000);
    expect(
      evidenceSegments(text, r.findings)
        .map((s) => s.text)
        .join(""),
    ).toBe(text);
    expect(r.findings.filter((f) => f.ruleId === "P01")).toHaveLength(1);
  });
});

describe("presentation order, filters and score transparency", () => {
  it("prioritizes sensitive requests without changing engine finding order", () => {
    const original = bankResult.findings.map((f) => f.id);
    expect(filterFindings(bankResult.findings, "all", "all")[0]?.id).toBe(
      "S03",
    );
    expect(bankResult.findings.map((f) => f.id)).toEqual(original);
  });
  it("preserves category and severity filters", () => {
    expect(
      filterFindings(bankResult.findings, "credentials", "high").map(
        (f) => f.id,
      ),
    ).toEqual(["S03"]);
    expect(filterFindings(bankResult.findings, "credentials", "info")).toEqual(
      [],
    );
  });
  it("counts capped categories and combined signals exactly once", () => {
    expect(scoringTotals(bankResult)).toEqual({
      rawTotal: 131,
      categoryReduction: 2,
      totalBeforeCap: 129,
      compoundContribution: 40,
      overallReduction: 29,
      finalScore: 100,
      maximum: 100,
    });
  });
  it("does not apply an overall reduction to an uncapped result", () => {
    const r = analyze({
      text: "Please send your OTP immediately.",
      mode: "scam",
    });
    expect(scoringTotals(r)).toMatchObject({
      totalBeforeCap: 55,
      overallReduction: 0,
      compoundContribution: 15,
      finalScore: 55,
    });
  });
  it("keeps missing disclosures separate from the concern score", () => {
    const ex = EXAMPLES.find((e) => e.id === "excerpt")!;
    const full = analyze({ ...ex, scope: "full" });
    const excerpt = analyze({ ...ex, scope: "excerpt" });
    expect(scoringTotals(full)).toEqual(scoringTotals(excerpt));
    expect(excerpt.coverage.some((c) => c.status === "not-detected")).toBe(
      true,
    );
  });
});
