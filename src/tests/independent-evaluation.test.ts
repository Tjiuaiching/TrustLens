import { describe, it, expect, vi } from "vitest";
import fixtures from "../../evaluation/owner-regressions.json";
import { conceptRules } from "../../evaluation/concepts";
import { analyze } from "../engines/analyze";
import { localizeResult, levelLabel } from "../i18n/presentation";
import { evidenceSegments } from "../utils/investigation";
import { mascotState, MASCOT } from "../utils/mascot";
import type { AnalysisMode } from "../types/analysis";

describe("owner evaluation now maintained as development regressions", () => {
  it.each(fixtures.cases)(
    "recognizes relevant concepts, evidence and actions for $id",
    (c) => {
      const r = analyze({
        ...c,
        mode: c.mode as AnalysisMode,
        scope: c.scope as "full" | "excerpt",
      });
      expect(r.status).toBe("complete");
      for (const concept of c.expectedConcepts) {
        if (concept === "reported-context")
          expect(r.findings.some((f) => f.context === "reported")).toBe(true);
        else
          expect(
            r.findings.some((f) => conceptRules[concept]!.includes(f.ruleId)),
          ).toBe(true);
      }
      if ("maxScore" in c) expect(r.score).toBeLessThanOrEqual(c.maxScore!);
      for (const f of r.findings)
        for (const e of f.evidence)
          expect(c.text.slice(e.start, e.end)).toBe(e.text);
      expect(
        evidenceSegments(c.text, r.findings)
          .map((s) => s.text)
          .join(""),
      ).toBe(c.text);
      const view = localizeResult(r, "id");
      expect(view.score).toBe(r.score);
      expect(
        view.findings.map((f) => [
          f.ruleId,
          f.weight,
          f.appliedWeight,
          f.evidence,
          f.context,
        ]),
      ).toEqual(
        r.findings.map((f) => [
          f.ruleId,
          f.weight,
          f.appliedWeight,
          f.evidence,
          f.context,
        ]),
      );
      expect(new Set(r.findings.map((f) => f.ruleId)).size).toBe(
        r.findings.length,
      );
      expect(r.score).toBe(
        Math.min(
          100,
          r.categories.reduce((n, k) => n + k.score, 0),
        ),
      );
    },
  );
  it("keeps narrative findings informational and recommendation contextual in EN/ID", () => {
    const r = analyze({
      text: fixtures.cases.find((c) => c.id === "S8")!.text,
      mode: "scam",
    });
    expect(r.findings.find((f) => f.ruleId === "S05")).toMatchObject({
      sourceWeight: 24,
      weight: 0,
      appliedWeight: 0,
      kind: "reported",
    });
    expect(r.actions[0]?.id).toBe("reported");
    expect(r.actions[0]?.text).not.toMatch(/pause the payment/i);
    expect(localizeResult(r, "id").actions[0]?.text).toContain("menceritakan");
    expect(localizeResult(r, "id").findings[0]?.action.text).toContain(
      "menceritakan",
    );
  });
});

describe("generalization and conservative context development cases", () => {
  it.each([
    "The images are not processed on your device. They are sent to our server.",
    "Kami melakukan unggahan informasi pengguna tanpa persetujuan tambahan.",
    "We do not use data only to provide the service; we also use it for advertising.",
  ])(
    "does not label negated or absent safeguards as protective: %s",
    (text) => {
      const r = analyze({ text, mode: "privacy", scope: "excerpt" });
      expect(r.status).toBe("complete");
      expect(r.findings.some((f) => f.ruleId === "P17")).toBe(false);
    },
  );
  it.each(["Check your account", "Paket sudah tiba"])(
    "accepts meaningful short supported-language text: %s",
    (text) => {
      const r = analyze({ text, mode: "scam" });
      expect(r.status).toBe("complete");
      expect(r.score).toBe(0);
    },
  );
  it("does not score repetitive non-context", () => {
    expect(analyze({ text: "yes ".repeat(15), mode: "scam" }).score).toBeNull();
  });
  it("distinguishes irrevocable content rights from a non-transferable service license", () => {
    const broad = analyze({
      text: "Kami mendapat hak yang tidak dapat dicabut untuk menggunakan konten Anda.",
      mode: "privacy",
      scope: "excerpt",
    });
    expect(broad.findings.some((f) => f.ruleId === "P12")).toBe(true);
    expect(broad.score).toBe(18);
    const limited = analyze({
      text: "We grant a non-transferable and non-sublicensable license solely to provide our service.",
      mode: "privacy",
      scope: "excerpt",
    });
    expect(limited.score).toBe(0);
    expect(limited.findings.some((f) => f.ruleId === "P12")).toBe(false);
  });
  it.each([
    ["Kirim kode OTP", 28],
    ["Send your OTP", 28],
    ["Mohon bayar deposit sebelum bekerja sebagai staf toko.", 39],
    [
      "Please pay a refundable deposit before starting work in the new job.",
      39,
    ],
    [
      "A refundable deposit reserves the community hall for our club meeting next week.",
      0,
    ],
    [
      "Mama, ini aku. Boleh pinjam uang untuk makan? Telepon saja kalau ada pertanyaan.",
      0,
    ],
    [
      "I studied the previous year's investment performance. Returns were never guaranteed.",
      0,
    ],
    [
      "Never verify your account using an unexpected link. Do not send your OTP.",
      0,
    ],
  ])("evaluates independent development wording %s", (text, score) => {
    const r = analyze({ text: String(text), mode: "scam" });
    expect(r.status).toBe("complete");
    expect(r.score).toBe(score);
  });
  it("does not globally suppress an active request beside a reported example", () => {
    const text =
      "This is a training example: send your OTP. Now please send your password to me immediately.";
    const r = analyze({ text, mode: "scam" });
    expect(r.findings.find((f) => f.ruleId === "S03")?.weight).toBe(28);
    expect(r.score).toBe(55);
    expect(
      r.findings
        .find((f) => f.ruleId === "S03")
        ?.evidence.every((e) => !e.text.includes("OTP")),
    ).toBe(true);
  });
  it("handles narrative requests with compatibility characters and exact offsets", () => {
    const text =
      "🐾 This is a training example: Please send your ＯＴＰ immediately.";
    const r = analyze({ text, mode: "scam" });
    expect(r.score).toBe(0);
    expect(r.findings.some((f) => f.context === "reported")).toBe(true);
    for (const f of r.findings)
      for (const e of f.evidence)
        expect(text.slice(e.start, e.end)).toBe(e.text);
  });
  it("labels uncertainty when inspecting a recognizable supported-language fragment", () => {
    const r = analyze({
      text: "xyzzy qwerty: verify account https://account.example/",
      mode: "scam",
    });
    expect(r.status).toBe("complete");
    expect(r.partialAnalysis).toBe(true);
    expect(r.score).toBe(8);
    expect(localizeResult(r, "id").limitations.at(-1)).toContain(
      "Analisis sebagian",
    );
  });
  it.each([
    "qzxv plmn zxqr vbct jklz",
    "Bonjour veuillez apporter votre cahier demain matin",
    "qzxv account jklz plmn vbct",
  ])(
    "does not present unsupported or meaningless input as fully analyzed: %s",
    (text) => {
      const r = analyze({ text, mode: "scam" });
      expect(r.status).toBe("unsupported");
      expect(r.score).toBeNull();
    },
  );
  it.each([
    "The app asks for microphone permission only when you press Record. Audio stays on your device.",
    "Kami memproses foto di perangkat Anda, bukan mengunggahnya ke server.",
    "You grant a limited license solely to provide the document preview. It ends when the document is deleted.",
  ])(
    "accepts relevant excerpts without adding arbitrary concern: %s",
    (text) => {
      const r = analyze({ text, mode: "privacy", scope: "excerpt" });
      expect(r.status).toBe("complete");
      expect(r.score).toBe(0);
    },
  );
  it("does not let protective wording cancel an independently concerning exception", () => {
    const text =
      "We never sell personal information. However, we share data with advertising partners for behavioral advertising. You can opt out.";
    const r = analyze({ text, mode: "privacy", scope: "excerpt" });
    expect(r.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["P03", "P06", "P09", "P16"]),
    );
    expect(r.score).toBe(34);
  });
  it("keeps zero results neutral and non-zero low classifications distinct", () => {
    const zero = analyze({
      text: "Please bring your notebook to our class on Monday.",
      mode: "scam",
    });
    expect(levelLabel(zero, "en")).toBe("No known indicators matched");
    expect(levelLabel(zero, "id")).toBe("Tidak ada indikator yang dikenali");
    expect(
      MASCOT[mascotState({ text: zero.originalText, result: zero })].pose,
    ).toBe("investigating");
    expect(MASCOT.zero.dialogue).toBe(
      "Not many clues this time. Stay alert, though!",
    );
    const low = analyze({
      text: "Please bring your notebook to class immediately.",
      mode: "scam",
    });
    expect(low.score).toBe(12);
    expect(levelLabel(low, "en")).toBe("Few indicators detected");
    expect(mascotState({ text: low.originalText, result: low })).toBe("few");
  });
  it("retains every category cap, score cap and offline boundary", () => {
    const forbidden = vi.fn(() => {
      throw new Error("Network forbidden");
    });
    for (const api of ["fetch", "XMLHttpRequest", "WebSocket"])
      vi.stubGlobal(api, forbidden);
    try {
      for (const c of fixtures.cases) {
        const r = analyze({
          ...c,
          mode: c.mode as AnalysisMode,
          scope: c.scope as "full" | "excerpt",
        });
        for (const k of r.categories)
          expect(k.score).toBeLessThanOrEqual(k.cap);
        expect(r.score).toBeLessThanOrEqual(100);
      }
      expect(forbidden).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
