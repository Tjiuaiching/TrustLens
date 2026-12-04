import { describe, expect, it, vi } from "vitest";
import { analyze } from "../engines/analyze";
import { analyzeUrls } from "../engines/scam/urls";
import { localizeResult } from "../i18n/presentation";
import { evidenceSegments } from "../utils/investigation";
import { mascotState, MASCOT } from "../utils/mascot";
import {
  PHISHING_FIXTURES,
  LEGITIMATE_FIXTURES,
  OWNER_PHISHING,
} from "./fixtures/phishing";

describe("real-world phishing coverage regression", () => {
  it("recognizes the contextual indicators in the sanitized owner fixture", () => {
    const result = analyze({ text: OWNER_PHISHING, mode: "scam" });
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(PHISHING_FIXTURES[0]!.expected),
    );
  });
  it.each([...PHISHING_FIXTURES, ...LEGITIMATE_FIXTURES])(
    "evaluates independent $id context",
    (fixture) => {
      const result = analyze({ text: fixture.text, mode: "scam" });
      expect(result.status).toBe("complete");
      const ids = result.findings.map((f) => f.ruleId);
      expect(ids).toEqual(expect.arrayContaining(fixture.expected));
      for (const id of fixture.absent ?? []) expect(ids).not.toContain(id);
      if (fixture.maxScore !== undefined)
        expect(result.score).toBeLessThanOrEqual(fixture.maxScore);
      for (const finding of result.findings)
        for (const evidence of finding.evidence)
          expect(fixture.text.slice(evidence.start, evidence.end)).toBe(
            evidence.text,
          );
    },
  );
  it("extracts the owner URL offline instead of treating extraction as reputation", () => {
    expect(
      () => new URL("https://89fa4402.r54w55etsr.pages.example/"),
    ).not.toThrow();
    const result = analyzeUrls(OWNER_PHISHING);
    for (const finding of result)
      for (const e of finding.evidence)
        expect(OWNER_PHISHING.slice(e.start, e.end)).toBe(e.text);
  });
  it.each([
    ["uppercase", OWNER_PHISHING.toUpperCase()],
    [
      "CRLF and tabs",
      OWNER_PHISHING.replace(/\n/g, "\r\n").replace(/ /g, "\t"),
    ],
    ["emoji prefix", `🐾🔎\n${OWNER_PHISHING}`],
    [
      "compatibility letters",
      OWNER_PHISHING.replace(/^[\s\S]*?(?=https:)/u, (body) =>
        body.replace(/[A-Za-z]/g, (c) =>
          String.fromCharCode(c.charCodeAt(0) + 0xfee0),
        ),
      ),
    ],
  ])("preserves score and exact interactive evidence with %s", (_, text) => {
    const baseline = analyze({ text: OWNER_PHISHING, mode: "scam" });
    const result = analyze({ text: text!, mode: "scam" });
    expect(result.score).toBe(baseline.score);
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      baseline.findings.map((f) => f.ruleId),
    );
    expect(
      evidenceSegments(text!, result.findings)
        .map((s) => s.text)
        .join(""),
    ).toBe(text);
    for (const finding of result.findings)
      for (const e of finding.evidence)
        expect(text!.slice(e.start, e.end)).toBe(e.text);
  });
  it.each([
    "silakan periksa tautan berikut",
    "buka tautan di bawah ini",
    "akses halaman berikut",
    "kunjungi laman berikut",
    "klik link untuk verifikasi",
    "follow the link below",
    "access the following page",
    "verify using this link",
  ])("links a multiline directive to its supplied URL: %s", (directive) => {
    const text = `We detected unusual account activity.\n${directive}\n\n\nhttps://review.service.example/`;
    const ids = analyze({ text, mode: "scam" }).findings.map((f) => f.ruleId);
    expect(ids).toEqual(expect.arrayContaining(["S02", "S09", "C02"]));
    expect(ids).not.toContain("S03");
  });
  it.each([
    "dukungan teknis",
    "tim IT",
    "administrator email",
    "layanan pelanggan",
    "technical support",
    "IT helpdesk",
    "email administrator",
  ])("does not score the role alone: %s", (role) => {
    const result = analyze({
      text: `${role}\nOur office is open on weekdays. Jadwal layanan tersedia setiap hari kerja.`,
      mode: "scam",
    });
    expect(result.score).toBe(0);
  });
  it.each([
    "aktivitas yang tidak biasa",
    "aktivitas mencurigakan",
    "percobaan login tidak dikenal",
    "akun Anda bermasalah",
    "unusual account activity",
    "suspicious login activity",
    "unauthorized access detected",
  ])(
    "requires request and supplied-link context around a security notice: %s",
    (scare) => {
      const notice = `${scare}. We are notifying you about your account. Kami memberi informasi tentang akun Anda.`;
      expect(analyze({ text: notice, mode: "scam" }).score).toBe(0);
      const result = analyze({
        text: `${notice}\nVerify your account.\nhttps://review.service.example/`,
        mode: "scam",
      });
      expect(result.findings.map((f) => f.ruleId)).toEqual(
        expect.arrayContaining(["S02", "S09", "C02"]),
      );
    },
  );
  it("does not bridge unrelated distant paragraphs", () => {
    const text = `Technical support. Unusual account activity.\n${"routine campus information. ".repeat(45)}\nVerify your account.\nhttps://a81b72c9.r83k71z2.review.example/`;
    const ids = analyze({ text, mode: "scam" }).findings.map((f) => f.ruleId);
    expect(ids).toContain("S09");
    for (const id of ["S02", "S08", "U04", "C02"])
      expect(ids).not.toContain(id);
  });
  it("retains explicit link evidence even when an official app is also mentioned", () => {
    const text =
      "Technical support: unusual account activity. Verify your account using the official app or click this link: https://a81b72c9.r83k71z2.review.example/";
    expect(
      analyze({ text, mode: "scam" }).findings.map((f) => f.ruleId),
    ).toEqual(expect.arrayContaining(["S02", "S09", "U04", "C02"]));
  });
  it("does not treat claims of an official website as identity verification", () => {
    const text =
      "Technical support: unusual account activity. Verify your account using the official website: https://a81b72c9.r83k71z2.review.example/";
    expect(
      analyze({ text, mode: "scam" }).findings.map((f) => f.ruleId),
    ).toEqual(expect.arrayContaining(["S02", "S09", "U04", "C02"]));
  });
  it("keeps repetition, category caps and the overall cap intact", () => {
    const repeated = analyze({
      text: `${OWNER_PHISHING}\n`.repeat(4),
      mode: "scam",
    });
    expect(repeated.score).toBe(
      analyze({ text: OWNER_PHISHING, mode: "scam" }).score,
    );
    const result = analyze({
      text: `${OWNER_PHISHING}\nPlease send your OTP immediately. Transfer payment outside the platform to a personal account. Install this APK. Open this link: https://short.example/a`,
      mode: "scam",
    });
    expect(result.score).toBe(100);
    expect(new Set(result.findings.map((f) => f.ruleId)).size).toBe(
      result.findings.length,
    );
    for (const category of result.categories)
      expect(category.score).toBeLessThanOrEqual(category.cap);
    expect(result.score).toBe(
      Math.min(
        100,
        result.categories.reduce((sum, c) => sum + c.score, 0),
      ),
    );
    expect(new Set(result.actions.map((a) => a.id)).size).toBe(
      result.actions.length,
    );
  });
  it("preserves every new finding and action through both locale presentations", () => {
    const raw = analyze({ text: OWNER_PHISHING, mode: "scam" });
    for (const locale of ["en", "id"] as const) {
      const view = localizeResult(raw, locale);
      expect(view.score).toBe(raw.score);
      expect(view.originalText).toBe(OWNER_PHISHING);
      expect(
        view.findings.map((f) => [
          f.ruleId,
          f.weight,
          f.appliedWeight,
          f.evidence,
          f.action.id,
          f.action.priority,
        ]),
      ).toEqual(
        raw.findings.map((f) => [
          f.ruleId,
          f.weight,
          f.appliedWeight,
          f.evidence,
          f.action.id,
          f.action.priority,
        ]),
      );
      for (const finding of view.findings) {
        expect(finding.title).toBeTruthy();
        expect(finding.explanation).toBeTruthy();
        expect(finding.action.text).toBeTruthy();
      }
    }
    expect(
      MASCOT[mascotState({ text: OWNER_PHISHING, result: raw })].pose,
    ).toBe("alert");
    expect(analyze({ text: OWNER_PHISHING, mode: "scam" })).toEqual(raw);
  });
  it("runs the new URL-context path without network APIs", () => {
    const forbidden = vi.fn(() => {
      throw new Error("No network allowed");
    });
    for (const name of ["fetch", "XMLHttpRequest", "WebSocket"])
      vi.stubGlobal(name, forbidden);
    try {
      expect(
        analyze({ text: OWNER_PHISHING, mode: "scam" }).findings.some(
          (f) => f.ruleId === "U04",
        ),
      ).toBe(true);
      expect(forbidden).not.toHaveBeenCalled();
    } finally {
      vi.unstubAllGlobals();
    }
  });
});
