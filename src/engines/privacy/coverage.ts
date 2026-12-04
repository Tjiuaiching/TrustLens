import type { AnalysisCoverage } from "../../types/analysis";
import { normalizeText, originalEvidence } from "../shared/text";

export const DISCLOSURES = [
  {
    id: "collection",
    label: "What is collected",
    patterns:
      /\b(?:collect|gather|personal data|device identifiers|accesses your (?:camera|microphone|location)|mengumpulkan|data pribadi|informasi pengguna)\b/gu,
  },
  {
    id: "sharing",
    label: "Who receives data",
    patterns:
      /\b(?:shar(?:e|ing)|sell|sold|sale|third.part(?:y|ies)|recipients|(?:business|commercial|advertising) partners|made available|membagikan|dibagikan|diteruskan|berbagi|menjual|pihak ketiga|mitra usaha)\b/gu,
  },
  {
    id: "tracking",
    label: "Tracking & profiling",
    patterns:
      /\b(?:cookies?|tracking|profiling|behavioral|behavioural|personalize offers across services|pelacakan|profil perilaku|personalisasi lintas layanan)\b/gu,
  },
  {
    id: "retention",
    label: "Retention period or criteria",
    patterns:
      /\b(?:retain|retention|keep|store|deleted|delete after|menyimpan|disimpan|retensi|dihapus|hapus setelah)\b/gu,
  },
  {
    id: "control",
    label: "Access, deletion & choice",
    patterns:
      /\b(?:access your data|correct|delet(?:e|ion)|opt.out|withdraw consent|mengakses|memperbaiki|menghapus|menarik persetujuan)\b/gu,
  },
  {
    id: "changes",
    label: "Policy change notification",
    patterns:
      /\b(?:(?:changes?|updates?|modify)[^.!?;]{0,35}(?:policy|terms)|(?:policy|terms)[^.!?;]{0,35}(?:changes?|updates?)|(?:mengubah|memperbarui)[^.!?;]{0,35}kebijakan|perubahan kebijakan|ketentuan ini[^.!?;]{0,35}berubah)\b/gu,
  },
  {
    id: "usage",
    label: "Content & secondary use",
    patterns:
      /\b(?:licen[cs]e|your content|model training|train (?:our )?models?|lisensi|konten anda|melatih model)\b/gu,
  },
  {
    id: "transfers",
    label: "International transfers",
    patterns:
      /\b(?:international|overseas|abroad|outside your country|other countries|luar negeri|negara lain|internasional)\b/gu,
  },
  {
    id: "purpose",
    label: "Why data is used",
    patterns:
      /\b(?:purposes?|to (?:provide|deliver|process|improve|operate)|tujuan|untuk (?:menyediakan|memproses|mengirim|meningkatkan))\b/gu,
  },
];

export function disclosureCoverage(
  text: string,
  scope: "full" | "excerpt",
): AnalysisCoverage[] {
  const normalized = normalizeText(text);
  return DISCLOSURES.map((item) => {
    const matches = [
      ...normalized.text.matchAll(new RegExp(item.patterns)),
    ].slice(0, 2);
    let status: AnalysisCoverage["status"] = matches.length
      ? "detected"
      : "not-detected";
    if (
      item.id === "retention" &&
      matches.length &&
      !/\b\d+ (?:days?|months?|years?|hari|bulan|tahun)\b|until (?:you|the|your)|until account|sampai|hingga/iu.test(
        normalized.text,
      )
    )
      status = "unclear";
    if (
      item.id === "purpose" &&
      /for any (?:business |commercial )?purpose|untuk tujuan apa pun|kepentingan komersial[^.!?;]{0,80}keperluan lain/iu.test(
        normalized.text,
      )
    )
      status = "unclear";
    return {
      id: item.id,
      label: item.label,
      status,
      detail:
        status === "detected"
          ? "Related wording was found; completeness and actual practice are not verified."
          : status === "unclear"
            ? "Related wording is present, but the criteria or scope need closer review."
            : scope === "excerpt"
              ? "Not detected in this excerpt. The full policy may cover this elsewhere."
              : "Not detected in the provided text. Check other sections or ask the provider.",
      evidence: matches.map((m) =>
        originalEvidence(text, normalized, m.index, m[0].length),
      ),
    };
  });
}
