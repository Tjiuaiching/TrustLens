import type { RiskIndicator } from "../../types/analysis";
import { normalizeText } from "../shared/text";
import { hasOpaqueSubdomains, hasSecurityVerificationLink } from "./context";

/** Remove unmatched wrappers, while preserving a valid IPv6 host or balanced URL path. */
function trimUrlPunctuation(value: string): string {
  const opening: Record<string, string> = { "(": ")", "[": "]", "{": "}" };
  const balance: Record<string, number> = { ")": 0, "]": 0, "}": 0 };
  for (const char of value) {
    const closing = opening[char];
    if (closing) balance[closing] = (balance[closing] ?? 0) + 1;
    else if (char in balance) balance[char] = (balance[char] ?? 0) - 1;
  }
  let end = value.length;
  while (end > 0) {
    const tail = value[end - 1] ?? "";
    if (/[.,;!?]/u.test(tail)) end--;
    else if ((balance[tail] ?? 0) < 0) {
      balance[tail] = (balance[tail] ?? 0) + 1;
      end--;
    } else break;
  }
  return value.slice(0, end);
}

/** Pure lexical parsing: no fetch, DNS lookup, navigation, or reputation request. */
export function analyzeUrls(text: string): RiskIndicator[] {
  const results = new Map<string, RiskIndicator>();
  const patterns = /\b(?:https?:\/\/|www\.)[^\s<>"']+/giu;
  for (const match of text.matchAll(patterns)) {
    const raw = trimUrlPunctuation(match[0]);
    let url: URL;
    try {
      url = new URL(/^www\./iu.test(raw) ? `https://${raw}` : raw);
    } catch {
      continue;
    }
    const host = url.hostname.toLowerCase().replace(/^www\./u, "");
    const add = (
      id: string,
      title: string,
      explanation: string,
      weight: number,
    ) => {
      const evidence = {
        text: raw,
        start: match.index,
        end: match.index + raw.length,
      };
      const existing = results.get(id);
      if (existing) {
        if (existing.evidence.length < 3) existing.evidence.push(evidence);
        return;
      }
      results.set(id, {
        id,
        ruleId: id,
        category: "links",
        title,
        explanation,
        weight,
        appliedWeight: 0,
        severity: "medium",
        kind: "indicator",
        evidence: [evidence],
        action: {
          id: "link",
          text: "Open the service through its official app or a known address instead of using the supplied link.",
          priority: 2,
        },
      });
    };
    if (
      /^(?:bit\.ly|tinyurl\.com|t\.co|s\.id|rb\.gy|short\.example)$/u.test(host)
    )
      add(
        "U01",
        "Shortened link hides its destination",
        "The visible host is a known shortening service or the fictional demo shortener. No destination was resolved.",
        12,
      );
    if (/^(?:\d{1,3}\.){3}\d{1,3}$/u.test(host) || host.startsWith("["))
      add(
        "U02",
        "Link uses a numeric address",
        "An IP-address link gives less recognizable identity context. Numeric addresses can also have legitimate uses.",
        14,
      );
    if (host.includes("xn--"))
      add(
        "U03",
        "Internationalized hostname needs careful review",
        "Punycode can represent ordinary international names or lookalike characters. The engine cannot distinguish intent.",
        10,
      );
    if (
      url.username ||
      url.password ||
      host.split(".").length > 5 ||
      raw.length > 220 ||
      (hasOpaqueSubdomains(host) &&
        hasSecurityVerificationLink(
          normalizeText(
            text.slice(
              Math.max(0, match.index - 600),
              match.index + raw.length + 600,
            ),
          ).text,
        ))
    )
      add(
        "U04",
        "Unusual link structure",
        "Embedded user information, deep nesting or a long URL can obscure the host. Two adjacent opaque-looking subdomains also count when paired with a nearby security scare and verification request. Hosting platforms and numeric-looking labels alone do not establish harm; no destination was checked.",
        12,
      );
  }
  return [...results.values()];
}
