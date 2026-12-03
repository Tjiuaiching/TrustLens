import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { analyze } from "../engines/analyze";
import { analyzeUrls } from "../engines/scam/urls";
import { normalizeText } from "../engines/shared/text";
import { highlightSegments } from "../utils/highlights";
import { HighlightedText } from "../components/HighlightedText";
import { EXAMPLES } from "../data/examples";
import { MAX_INPUT_LENGTH } from "../rules/categories";
import type { AnalysisMode } from "../types/analysis";

const scam = (text: string) => analyze({ text, mode: "scam" });
const privacy = (text: string, scope: "full" | "excerpt" = "full") =>
  analyze({ text, mode: "privacy", scope });
const example = (id: string) => {
  const fixture = EXAMPLES.find((e) => e.id === id);
  if (!fixture) throw new Error(`Unknown fixture ${id}`);
  return fixture;
};
const ids = (text: string, mode: AnalysisMode = "scam") =>
  analyze({ text, mode }).findings.map((f) => f.ruleId);

afterEach(() => vi.unstubAllGlobals());

describe("validation and determinism", () => {
  it.each(["", "  \n\t "])("does not score empty input: %j", (text) => {
    const result = scam(text);
    expect(result.status).toBe("empty");
    expect(result.score).toBeNull();
    expect(result.findings).toEqual([]);
  });
  it.each(["Help!", "Send OTP", "a".repeat(30)])(
    "requires adequate context: %j",
    (text) => {
      expect(scam(text).status).toBe("too-short");
      expect(scam(text).score).toBeNull();
    },
  );
  it("supports more than 30,000 characters without unbounded findings", () => {
    const text = "Please send your OTP immediately. ".repeat(1100);
    const result = scam(text);
    expect(text.length).toBeGreaterThan(30_000);
    expect(result.status).toBe("complete");
    expect(result.score).toBe(55);
    expect(
      result.findings.find((f) => f.ruleId === "S03")?.evidence,
    ).toHaveLength(3);
  });
  it("accepts the maximum size and rejects a larger input", () => {
    const text = "Please review your account details in the official app. "
      .repeat(2000)
      .slice(0, MAX_INPUT_LENGTH);
    expect(scam(text).status).toBe("complete");
    expect(scam(text + "x").status).toBe("too-long");
    expect(scam(text + "x").score).toBeNull();
  });
  it("does not turn unsupported-language text into a reassuring zero", () => {
    const result = scam(
      "Bonjour veuillez envoyer votre code de vérification maintenant merci beaucoup",
    );
    expect(result.status).toBe("unsupported");
    expect(result.score).toBeNull();
  });
  it("handles unrelated privacy input as insufficient context", () => {
    expect(
      privacy("Please bring your notebook to our class on Monday.").status,
    ).toBe("insufficient");
  });
  it("is deterministic including evidence, actions and ordering", () => {
    const input = example("bank");
    expect(analyze(input)).toEqual(analyze(input));
  });
  it("never claims a low score proves safety", () => {
    const result = scam(example("reminder").text);
    expect(result.score).toBe(0);
    expect(result.summary).toContain("does not establish safety");
  });
});

describe("message rules in context", () => {
  it("leaves an ordinary English reminder unscored", () => {
    expect(scam(example("reminder").text).score).toBe(0);
  });
  it("leaves an ordinary Indonesian reminder unscored", () => {
    const result = scam(
      "Halo, kami mengingatkan Anda untuk membayar langganan bulanan pada hari Jumat. Silakan periksa tagihan di aplikasi resmi yang biasa Anda gunakan. Jika sudah dibayar, abaikan pesan ini.",
    );
    expect(result.language).toBe("id");
    expect(result.score).toBe(0);
  });
  it("finds multiple independent signals in a suspicious English message", () => {
    const result = scam(example("bank").text);
    expect(result.score).toBeGreaterThanOrEqual(70);
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining([
        "S01",
        "S02",
        "S03",
        "S08",
        "S09",
        "S10",
        "C01",
        "C02",
        "C04",
      ]),
    );
  });
  it("finds Indonesian job fees and identity requests", () => {
    const result = scam(example("job").text);
    expect(result.language).toBe("id");
    expect(result.score).toBeGreaterThanOrEqual(40);
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["S01", "S04", "S05", "C03"]),
    );
  });
  it("detects time pressure without declaring fraud", () => {
    expect(
      ids(
        "Please review your account immediately. This request expires today.",
      ),
    ).toContain("S01");
  });
  it("requires a request for credential findings", () => {
    expect(
      ids("Please send your verification code to me for this account."),
    ).toContain("S03");
    expect(
      ids("Your password is protected by our account security settings."),
    ).not.toContain("S03");
  });
  it("adds an exact combined-signal weight", () => {
    const result = scam("Please send your OTP immediately.");
    expect(result.score).toBe(55);
    expect(result.findings.find((f) => f.ruleId === "C01")?.weight).toBe(15);
  });
  it("does not combine unrelated distant messages", () => {
    const result = scam(
      "Please act now. " +
        "Please review the scheduled meeting notes. ".repeat(20) +
        "Please send your OTP to verify your account.",
    );
    expect(result.findings.map((f) => f.ruleId)).not.toContain("C01");
  });
  it("does not inflate repeated indicator scores", () => {
    const once = scam("Please send your OTP immediately.");
    expect(scam("Please send your OTP immediately. ".repeat(15)).score).toBe(
      once.score,
    );
  });
  it("enforces category caps with multiple actual rules", () => {
    const result = scam(
      "Please send your OTP and provide your credit card number immediately.",
    );
    const category = result.categories.find((c) => c.id === "credentials");
    expect(category?.rawScore).toBe(44);
    expect(category?.score).toBe(30);
    expect(result.findings.find((f) => f.ruleId === "S04")?.appliedWeight).toBe(
      2,
    );
  });
  it("caps the compound category and the final score", () => {
    const result = scam(example("bank").text);
    expect(result.categories.find((c) => c.id === "compound")?.score).toBe(40);
    expect(result.score).toBe(100);
    const maximum = scam(
      example("bank").text +
        " Pay an upfront fee and allow remote access to your device.",
    );
    expect(maximum.score).toBe(100);
  });
  it("ignores protective English OTP warnings", () => {
    const result = scam(example("otp-warning").text);
    expect(result.score).toBe(0);
    expect(result.findings).toEqual([]);
  });
  it("ignores protective Indonesian OTP warnings", () => {
    expect(
      scam(
        "Kami mengingatkan Anda: jangan kirim kode verifikasi, OTP atau kata sandi kepada siapa pun. Jangan klik tautan yang tidak dikenal.",
      ).score,
    ).toBe(0);
  });
  it("honors the clause after a negated phrase", () => {
    const result = scam(
      "Do not send your password, but please send your OTP now to verify your account.",
    );
    expect(
      result.findings.find((f) => f.ruleId === "S03")?.evidence[0]?.text,
    ).toContain("send your OTP");
  });
  it("does not treat an organization name as impersonation", () => {
    expect(
      ids(
        "Your Northstar Bank monthly statement is available in your usual app.",
      ),
    ).not.toContain("S08");
  });
  it("detects requests for remote access and unexpected installation", () => {
    expect(
      ids(
        "Please install this remote access application from the attached file for support.",
      ),
    ).toContain("S11");
  });
  it("does not flag an ordinary subscription payment as an advance fee", () => {
    expect(ids(example("reminder").text)).not.toContain("S05");
  });
  it("detects secrecy without treating the negative wording as protective", () => {
    expect(
      ids("Please send this payment and do not tell anyone about this offer."),
    ).toContain("S10");
  });
});

describe("privacy concerns and disclosure coverage", () => {
  it("finds advertising sharing, sale and profiling", () => {
    expect(ids(example("advertising").text, "privacy")).toEqual(
      expect.arrayContaining([
        "P03",
        "P04",
        "P06",
        "P07",
        "P11",
        "P12",
        "P13",
        "P15",
      ]),
    );
  });
  it("does not confuse third-party service providers with advertising partners", () => {
    const result = privacy(
      "We share your data with third-party service providers to deliver your orders.",
    );
    expect(result.score).toBe(0);
    expect(result.findings.map((f) => f.ruleId)).toContain("P05");
  });
  it("does not flag “we do not sell your data” as selling", () => {
    const result = privacy(example("no-sale").text);
    expect(result.findings.map((f) => f.ruleId)).not.toContain("P04");
    expect(result.findings.map((f) => f.ruleId)).toContain("P16");
    expect(result.score).toBe(0);
  });
  it("handles Indonesian no-sale language", () => {
    expect(
      ids(
        "Kami tidak menjual data pribadi Anda. Kami mengumpulkan email untuk menyediakan layanan.",
        "privacy",
      ),
    ).not.toContain("P04");
  });
  it("does not flag a promise to avoid unannounced policy changes", () => {
    expect(
      ids(
        "We will not update this policy without prior notice to you.",
        "privacy",
      ),
    ).not.toContain("P11");
    expect(
      ids(
        "Kami tidak akan mengubah kebijakan tanpa pemberitahuan kepada Anda.",
        "privacy",
      ),
    ).not.toContain("P11");
  });
  it("does not lose a positive clause after a no-sale statement", () => {
    const result = privacy(
      "We do not sell your data, but we share your data with advertising partners.",
    );
    expect(result.findings.map((f) => f.ruleId)).toContain("P03");
    expect(result.findings.map((f) => f.ruleId)).not.toContain("P04");
  });
  it("identifies clear retention and user controls without subtracting risk", () => {
    const result = privacy(example("transparent").text);
    expect(result.score).toBe(0);
    expect(result.findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["P08", "P09", "P16"]),
    );
    expect(result.coverage.find((c) => c.id === "retention")?.status).toBe(
      "detected",
    );
  });
  it("marks open-ended retention as unclear and adds a concern", () => {
    const result = privacy(example("retention").text);
    expect(result.findings.map((f) => f.ruleId)).toContain("P07");
    expect(result.coverage.find((c) => c.id === "retention")?.status).toBe(
      "unclear",
    );
  });
  it("does not infer missing full-policy disclosures from an excerpt", () => {
    const fixture = example("excerpt");
    const result = privacy(fixture.text, "excerpt");
    expect(result.scope).toBe("excerpt");
    expect(result.coverage.find((c) => c.id === "sharing")?.status).toBe(
      "not-detected",
    );
    expect(result.coverage.find((c) => c.id === "sharing")?.detail).toContain(
      "full policy may cover",
    );
    expect(result.score).toBe(privacy(fixture.text, "full").score);
  });
  it("never creates fabricated evidence for missing disclosures", () => {
    const result = privacy(
      "We collect your email to provide a useful service.",
    );
    expect(result.coverage.find((c) => c.id === "retention")?.evidence).toEqual(
      [],
    );
    expect(result.score).toBe(0);
  });
  it("treats explicit control restrictions as concerns", () => {
    expect(
      ids(
        "You cannot delete your personal data. We retain account information indefinitely.",
        "privacy",
      ),
    ).toContain("P10");
  });
  it("does not count protective wording as a score discount", () => {
    const a = privacy(
      "We may sell your personal information to advertising partners.",
    );
    const b = privacy(
      "We may sell your personal information to advertising partners. You can delete your data.",
    );
    expect(a.score).toBeGreaterThan(0);
    expect(b.score).toBe(a.score);
  });
  it("does not penalize ordinary international processing", () => {
    const result = privacy(
      "We process your data in other countries to provide the service.",
    );
    expect(result.score).toBe(0);
    expect(result.findings.map((f) => f.ruleId)).toContain("P14");
  });
  it.each(EXAMPLES.filter((e) => e.mode === "privacy"))(
    "runs the privacy demo: $title",
    (fixture) => {
      const result = analyze(fixture);
      expect(result.status).toBe("complete");
      expect(result.coverage).toHaveLength(9);
    },
  );
});

describe("evidence integrity and safe display", () => {
  it.each(EXAMPLES)("extracts exact original evidence: $title", (fixture) => {
    const result = analyze(fixture);
    expect(result.status).toBe("complete");
    for (const finding of result.findings)
      for (const evidence of finding.evidence) {
        expect(evidence.end).toBeGreaterThan(evidence.start);
        expect(fixture.text.slice(evidence.start, evidence.end)).toBe(
          evidence.text,
        );
      }
  });
  it("preserves offsets after emoji, fullwidth characters, newlines and ligatures", () => {
    const text =
      "🔒 Please send your ＯＴＰ immediately.\nWe need your conﬁrmation.";
    const result = scam(text);
    const evidence = result.findings.find((f) => f.ruleId === "S03")
      ?.evidence[0];
    expect(evidence).toBeDefined();
    expect(evidence?.text).toBe("send your ＯＴＰ");
    expect(text.slice(evidence!.start, evidence!.end)).toBe(evidence?.text);
    expect(normalizeText("ﬁ").starts).toEqual([0, 0]);
  });
  it("handles curly apostrophes in protective warnings", () => {
    expect(
      scam(
        "Please don’t share your OTP with anyone. We care about your security.",
      ).score,
    ).toBe(0);
  });
  it("merges overlapping evidence without duplicating original text", () => {
    const text = "Please send your OTP immediately.";
    const result = scam(text);
    const segments = highlightSegments(
      text,
      result.findings.flatMap((f) => f.evidence),
    );
    expect(segments.map((s) => s.text).join("")).toBe(text);
    expect(segments.filter((s) => s.highlighted)).toHaveLength(2);
  });
  it("discards invalid or mismatched highlight ranges", () => {
    expect(
      highlightSegments("real text", [
        { start: 0, end: 4, text: "fake" },
        { start: -1, end: 3, text: "rea" },
      ]),
    ).toEqual([{ text: "real text", highlighted: false, start: 0 }]);
  });
  it("renders malicious HTML as escaped text, without executable elements", () => {
    const text =
      "<img src=x onerror=alert(1)><script>alert(2)</script> Please send your OTP immediately.";
    const result = scam(text);
    const html = renderToStaticMarkup(
      <HighlightedText
        text={text}
        evidence={result.findings.flatMap((f) => f.evidence)}
      />,
    );
    expect(html).not.toContain("<img");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;script&gt;");
  });
  it("deduplicates recommended actions and prioritizes secret protection", () => {
    const result = scam(example("bank").text);
    expect(new Set(result.actions.map((a) => a.id)).size).toBe(
      result.actions.length,
    );
    expect(result.actions[0]?.id).toBe("credentials");
  });
});

describe("offline URL analysis", () => {
  it("performs no network or navigation calls", () => {
    const fetch = vi.fn(() => {
      throw new Error("Network forbidden");
    });
    vi.stubGlobal("fetch", fetch);
    const findings = analyzeUrls(
      "https://bit.ly/demo https://127.0.0.1/login https://xn--pple-43d.example https://bank.example@bad.example/login",
    );
    expect(findings.map((f) => f.ruleId)).toEqual(
      expect.arrayContaining(["U01", "U02", "U03", "U04"]),
    );
    expect(fetch).not.toHaveBeenCalled();
  });
  it("checks www links and strips sentence punctuation from evidence", () => {
    const text = "Visit www.bit.ly/demo, but please verify your account first.";
    const result = analyzeUrls(text);
    expect(result[0]?.evidence[0]?.text).toBe("www.bit.ly/demo");
  });
  it("tolerates malformed URLs without throwing", () => {
    expect(() =>
      analyzeUrls("https://[invalid and https:// and https://%zz"),
    ).not.toThrow();
  });
  it("preserves IPv6 brackets and balanced paths while removing outer wrappers", () => {
    const result = analyzeUrls("(https://[::1]). [https://127.0.0.1/login] https://bit.ly/topic(one)");
    expect(result.find(f => f.ruleId === "U02")?.evidence.map(e => e.text)).toEqual(["https://[::1]", "https://127.0.0.1/login"]);
    expect(result.find(f => f.ruleId === "U01")?.evidence[0]?.text).toBe("https://bit.ly/topic(one)");
  });
  it("does not label every ordinary URL suspicious", () => {
    expect(analyzeUrls("https://paperbird.example/help")).toEqual([]);
  });
  it("caps link contributions when several structural patterns match", () => {
    const result = scam(
      "Please open this link to verify your account: https://127.0.0.1/login and https://bit.ly/demo.",
    );
    expect(result.categories.find((c) => c.id === "links")?.score).toBe(22);
  });
});
