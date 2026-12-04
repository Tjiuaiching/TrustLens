import { describe, expect, it, vi } from "vitest";
import { analyze } from "../engines/analyze";
import { evidenceSegments } from "../utils/investigation";
import { localizeResult } from "../i18n/presentation";

describe("independent pre-submission fixtures", () => {
  it.each([
    {
      language: "en",
      text: "Please review the notes you requested in your usual app. We will meet tomorrow.",
    },
    {
      language: "id",
      text: "Terima kasih, Anda dapat melihat jadwal kami di aplikasi yang biasa digunakan.",
    },
    {
      language: "en",
      text: "Our team will never ask you to provide your password. Please contact your bank directly.",
    },
    {
      language: "id",
      text: "Kami tidak akan meminta Anda memberikan kata sandi. Jangan kirimkan kode verifikasi kepada siapa pun.",
    },
  ])(
    "keeps ordinary/protective $language messages at zero weighted points",
    ({ text, language }) => {
      const result = analyze({ text, mode: "scam" });
      expect(result.status).toBe("complete");
      expect(result.language).toBe(language);
      expect(result.score).toBe(0);
      expect(result.summary).toContain("does not establish safety");
    },
  );
  it("recognizes an independent Indonesian secret-and-urgency request", () => {
    const result = analyze({
      text: "Tolong berikan kode rahasia untuk memulihkan akun Anda sekarang juga.",
      mode: "scam",
    });
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["S01", "S03", "C01"]),
    );
    expect(result.score).toBe(55);
    expect(result.actions[0]?.id).toBe("credentials");
  });
  it("does not let a no-sale clause cancel actual advertising sharing", () => {
    const result = analyze({
      text: "We do not sell data, but we share personal data with advertising partners.",
      mode: "privacy",
    });
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["P03", "P16"]),
    );
    expect(result.score).toBe(18);
  });
  it("caps independent financial patterns without multiplying duplicate rules", () => {
    const text =
      "Please pay an upfront fee to claim your prize. You have won a prize. Transfer the funds to a personal account immediately.";
    const once = analyze({ text, mode: "scam" });
    const repeated = analyze({
      text: `${text} ${text} ${text} ${text}`,
      mode: "scam",
    });
    expect(once.categories.find((c) => c.id === "financial")).toMatchObject({
      score: 28,
    });
    expect(repeated.score).toBe(once.score);
    expect(new Set(repeated.findings.map((f) => f.ruleId)).size).toBe(
      repeated.findings.length,
    );
    expect(repeated.findings.every((f) => f.evidence.length <= 3)).toBe(true);
    expect(repeated.score).toBeLessThanOrEqual(100);
  });
  it("preserves a long Unicode source, exact overlapping offsets and locale-independent assessment", () => {
    const text = "🐾\u00a0".repeat(20000) + "Please send your OTP immediately.";
    const result = analyze({ text, mode: "scam" });
    expect(result.score).toBe(55);
    for (const finding of result.findings)
      for (const evidence of finding.evidence)
        expect(text.slice(evidence.start, evidence.end)).toBe(evidence.text);
    const segments = evidenceSegments(text, result.findings);
    expect(segments.map((s) => s.text).join("")).toBe(text);
    expect(segments.some((s) => s.findingIds.length > 1)).toBe(true);
    const id = localizeResult(result, "id");
    expect(id.score).toBe(result.score);
    expect(id.originalText).toBe(text);
    expect(id.findings.map((f) => f.evidence)).toEqual(
      result.findings.map((f) => f.evidence),
    );
  });
  it.each([
    { label: "empty", text: "" },
    { label: "too short", text: "Help!" },
    { label: "too long", text: "word ".repeat(20001) },
  ])("returns no numeric verdict for $label input", ({ text }) => {
    const result = analyze({ text, mode: "scam" });
    expect(result.status).not.toBe("complete");
    expect(result.score).toBeNull();
  });
  it("keeps missing full/excerpt coverage separate from concern scoring", () => {
    const text =
      "We collect precise location information to provide our mapping service.";
    const full = analyze({ text, mode: "privacy", scope: "full" });
    const excerpt = analyze({ text, mode: "privacy", scope: "excerpt" });
    expect(full.score).toBe(12);
    expect(excerpt.score).toBe(full.score);
    expect(full.coverage).toHaveLength(9);
    expect(
      full.coverage.find((c) => c.status === "not-detected")?.detail,
    ).not.toBe(
      excerpt.coverage.find((c) => c.status === "not-detected")?.detail,
    );
  });
  it("executes both engines without fetch, XHR or WebSocket", () => {
    const fetch = vi.fn(() => {
      throw new Error("Forbidden network");
    });
    const xhr = vi.fn(() => {
      throw new Error("Forbidden network");
    });
    vi.stubGlobal("fetch", fetch);
    vi.stubGlobal("XMLHttpRequest", xhr);
    vi.stubGlobal("WebSocket", xhr);
    try {
      analyze({
        mode: "scam",
        text: "Please open this link to verify your account: https://127.0.0.1/verify.",
      });
      analyze({
        mode: "privacy",
        text: "We collect your email to provide our service and delete it after 20 days.",
      });
      expect(fetch).not.toHaveBeenCalled();
      expect(xhr).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
  it("shows a clearly attributed training request as informational without concern points", () => {
    const result = analyze({
      mode: "scam",
      text: "This is a training example: Please send your OTP immediately.",
    });
    expect(result.score).toBe(0);
    expect(result.findings.find((f) => f.ruleId === "S03")).toMatchObject({
      kind: "reported",
      sourceWeight: 28,
      weight: 0,
    });
    expect(result.summary).not.toMatch(/confirmed fraud|definitely a scam/iu);
  });
  it("records an obfuscated-secret false negative with an explicit reading-aid boundary", () => {
    const result = analyze({
      mode: "scam",
      text: "Please send your p a s s w o r d to our support team.",
    });
    expect(result.score).toBe(0);
    expect(result.summary).toContain("does not establish safety");
  });
});

describe("compatibility-normalized secondary checks", () => {
  it("recognizes a full-width retention period consistently with the matched rule", () => {
    const text =
      "We retain your data for ３０ ｄａｙｓ to provide our service.";
    const result = analyze({ text, mode: "privacy" });
    expect(result.findings.some((f) => f.ruleId === "P08")).toBe(true);
    expect(result.coverage.find((c) => c.id === "retention")?.status).toBe(
      "detected",
    );
  });
  it("marks a full-width broad purpose unclear just like ordinary-width text", () => {
    const text = "We may use personal data ｆｏｒ ａｎｙ ｐｕｒｐｏｓｅ.";
    const result = analyze({ text, mode: "privacy" });
    expect(result.findings.some((f) => f.ruleId === "P15")).toBe(true);
    expect(result.coverage.find((c) => c.id === "purpose")?.status).toBe(
      "unclear",
    );
  });
  it("recognizes compatibility-normalized job context while preserving original evidence", () => {
    const text =
      "Please pay a registration fee to start your new ＪＯＢ with our company.";
    const result = analyze({ text, mode: "scam" });
    const plain = analyze({ text: text.normalize("NFKC"), mode: "scam" });
    expect(result.findings.map((f) => f.ruleId)).toContain("C03");
    expect(result.score).toBe(plain.score);
    for (const finding of result.findings)
      for (const evidence of finding.evidence)
        expect(text.slice(evidence.start, evidence.end)).toBe(evidence.text);
  });
});
