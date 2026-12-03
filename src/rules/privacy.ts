import type { RecommendedAction, RiskRule } from "../types/analysis";

const review = (id: string, text: string): RecommendedAction => ({
  id,
  text,
  priority: 3,
});
const sharing = review(
  "sharing",
  "Check which recipients receive your data and whether advertising sharing can be disabled.",
);
const retention = review(
  "retention",
  "Look for a concrete retention period or deletion criteria; ask the provider if these remain unclear.",
);
export const PRIVACY_RULES: RiskRule[] = [
  {
    id: "P01",
    mode: "privacy",
    category: "collection",
    title: "Ordinary data collection disclosed",
    weight: 0,
    severity: "info",
    kind: "disclosed",
    patterns: [
      /\b(?:collect|gather|process)\b[^.!?;]{0,80}\b(?:contact|email|name|phone|device|ip address|payment|financial)\b/gu,
      /\b(?:mengumpulkan|memproses)\b[^.!?;]{0,80}\b(?:kontak|email|nama|telepon|perangkat|alamat ip|pembayaran|keuangan)\b/gu,
    ],
    explanation:
      "The text describes collection of contact, device or financial information. Collection alone does not establish harm or unlawfulness.",
    action: review(
      "collection",
      "Compare the data collected with what you need the service to do.",
    ),
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P02",
    mode: "privacy",
    category: "collection",
    title: "Precise location or sensitive data collection",
    weight: 12,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:collect|process|store)\b[^.!?;]{0,65}\b(?:precise (?:location|gps)|biometric|health (?:data|information)|religious|sexual orientation)\b/gu,
      /\b(?:mengumpulkan|memproses|menyimpan)\b[^.!?;]{0,65}\b(?:lokasi (?:presisi|tepat)|biometrik|data kesehatan|agama)\b/gu,
    ],
    explanation:
      "Sensitive data or precise location can reveal intimate details. Whether collection is appropriate depends on purpose and safeguards.",
    action: review(
      "sensitive-data",
      "Review why sensitive data is necessary and whether you can decline or limit collection.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P03",
    mode: "privacy",
    category: "sharing",
    title: "Sharing with advertising partners",
    weight: 18,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:share|disclose|provide)\b[^.!?;]{0,100}\b(?:advertis(?:ing|ers|ement)|marketing partners|data brokers)\b/gu,
      /\b(?:membagikan|berbagi|memberikan)\b[^.!?;]{0,100}\b(?:mitra iklan|pengiklan|pemasaran|pialang data)\b/gu,
    ],
    explanation:
      "Advertising recipients may use information beyond the service you intended to use. The effect depends on the data and available controls.",
    action: sharing,
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P04",
    mode: "privacy",
    category: "sharing",
    title: "Sale of personal information",
    weight: 24,
    severity: "high",
    kind: "concern",
    patterns: [
      /\b(?:sell|selling|sale of)\b[^.!?;]{0,50}\b(?:data|personal information|information about you)\b/gu,
      /\b(?:menjual|penjualan)\b[^.!?;]{0,50}\b(?:data|informasi pribadi)\b/gu,
    ],
    explanation:
      "The wording allows sale of personal information. Review the scope and any opt-out process.",
    action: sharing,
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P05",
    mode: "privacy",
    category: "sharing",
    title: "Third-party or affiliate sharing disclosed",
    weight: 0,
    severity: "info",
    kind: "disclosed",
    patterns: [
      /\b(?:share|disclose)\b[^.!?;]{0,100}\b(?:third parties|third.party|affiliates|service providers|processors)\b/gu,
      /\b(?:membagikan|berbagi)\b[^.!?;]{0,100}\b(?:pihak ketiga|afiliasi|penyedia layanan)\b/gu,
    ],
    explanation:
      "Sharing is described. Service providers can have ordinary operational roles; this finding makes no legal or safety judgment.",
    action: sharing,
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P06",
    mode: "privacy",
    category: "tracking",
    title: "Behavioral profiling or tracking across services",
    weight: 16,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:behavioral (?:advertising|profiling)|behavioural (?:advertising|profiling)|cross.(?:service|site|app) tracking|track (?:you|your activity) across|build (?:a )?profile|persistent identifiers)\b/gu,
      /\b(?:iklan berbasis perilaku|profil perilaku|pelacakan lintas (?:situs|layanan)|melacak aktivitas anda di berbagai|pengenal persisten)\b/gu,
    ],
    explanation:
      "Combining activity over time or across services can create a detailed profile of your interests or behavior.",
    action: review(
      "tracking",
      "Review personalization settings and controls for tracking across services.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P07",
    mode: "privacy",
    category: "retention",
    title: "Indefinite or open-ended retention",
    weight: 18,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:retain|keep|store)\b[^.!?;]{0,70}\b(?:indefinitely|forever|without (?:a )?time limit|as long as (?:we|deemed|necessary)|for as long as necessary)\b/gu,
      /\b(?:menyimpan|disimpan|simpan)\b[^.!?;]{0,70}\b(?:tanpa batas waktu|selamanya|selama (?:yang )?(?:kami|diperlukan|dianggap perlu))\b/gu,
    ],
    explanation:
      "The wording gives no concrete time limit in this clause. Other sections may provide criteria or legal retention requirements.",
    action: retention,
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P08",
    mode: "privacy",
    category: "retention",
    title: "A concrete retention period is stated",
    weight: 0,
    severity: "info",
    kind: "protective",
    patterns: [
      /\b(?:retain|keep|store|delete)\b[^.!?;]{0,65}\b\d+ (?:days?|months?|years?)\b/gu,
      /\b(?:menyimpan|disimpan|menghapus|hapus)\b[^.!?;]{0,65}\b\d+ (?:hari|bulan|tahun)\b/gu,
    ],
    explanation:
      "A time period is present. Check when it begins, what data it covers, and any exceptions; wording does not verify actual practice.",
    action: retention,
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P09",
    mode: "privacy",
    category: "control",
    title: "A user control is described",
    weight: 0,
    severity: "info",
    kind: "protective",
    patterns: [
      /\b(?:you (?:can|may|have the right to)|users can|request to)\b[^.!?;]{0,75}\b(?:access|correct|delet(?:e|ion)|opt.out|withdraw (?:your )?consent)\b/gu,
      /\b(?:anda (?:dapat|bisa|berhak)|pengguna dapat)\b[^.!?;]{0,75}\b(?:mengakses|memperbaiki|menghapus|menolak|menarik persetujuan)\b/gu,
    ],
    explanation:
      "The text offers a way to exercise control. Check the procedure and any restrictions; the engine cannot verify that it works.",
    action: review(
      "control",
      "Find the actual settings or contact process for access, correction, deletion and withdrawal of consent.",
    ),
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P10",
    mode: "privacy",
    category: "control",
    title: "A data control is explicitly restricted",
    weight: 15,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:cannot|can not|may not|not able to)\s+(?:request )?(?:delete|opt.out|withdraw consent|access your data)\b/gu,
      /\b(?:tidak dapat|tidak bisa|tidak berhak)\s+(?:menghapus|menolak|menarik persetujuan|mengakses data)\b/gu,
    ],
    explanation:
      "The wording restricts a data control. Context and exceptions matter, so read the surrounding terms.",
    action: review(
      "control",
      "Ask the provider what control is available and whether there are exceptions or alternative settings.",
    ),
    reference: "prototype",
  },
  {
    id: "P11",
    mode: "privacy",
    category: "changes",
    title: "Changes without meaningful notification",
    weight: 12,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:change|update|modify)\b[^.!?;]{0,70}\b(?:without (?:prior )?notice|without notifying|at (?:our )?sole discretion)\b/gu,
      /\b(?:mengubah|memperbarui|diubah)\b[^.!?;]{0,70}\b(?:tanpa (?:pemberitahuan|notifikasi)|kebijakan sepihak)\b/gu,
    ],
    explanation:
      "Changes could take effect without a meaningful opportunity to review new uses of data.",
    action: review(
      "changes",
      "Check how policy changes are communicated and when new terms take effect.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P12",
    mode: "privacy",
    category: "usage",
    title: "Broad rights over submitted content",
    weight: 18,
    severity: "high",
    kind: "concern",
    patterns: [
      /\b(?:perpetual|irrevocable|unlimited)\b[^.!?;]{0,65}\b(?:licen[cs]e|rights)\b/gu,
      /\b(?:lisensi|hak)\b[^.!?;]{0,65}\b(?:abadi|tidak dapat dicabut|tanpa batas)\b/gu,
    ],
    explanation:
      "Broad or lasting content rights may extend beyond delivering the service. Read what content and uses the license covers.",
    action: review(
      "content",
      "Review the license scope and whether deleting content ends the provider’s usage rights.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P13",
    mode: "privacy",
    category: "usage",
    title: "Content or data used for model training",
    weight: 14,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:use|using|process)\b[^.!?;]{0,75}\b(?:train (?:our |ai |machine.learning )?(?:models?|systems?)|model training)\b/gu,
      /\b(?:menggunakan|memproses)\b[^.!?;]{0,75}\b(?:melatih model|pelatihan model)\b/gu,
    ],
    explanation:
      "Training can be a secondary use of content. The concern depends on the material, consent and available exclusions.",
    action: review(
      "training",
      "Check whether model training is optional and whether you can exclude private content.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P14",
    mode: "privacy",
    category: "transfers",
    title: "International transfers disclosed",
    weight: 0,
    severity: "info",
    kind: "disclosed",
    patterns: [
      /\b(?:transfer|store|process)\b[^.!?;]{0,75}\b(?:outside your country|internationally|other countries|overseas|abroad)\b/gu,
      /\b(?:mentransfer|memproses|menyimpan|transfer)\b[^.!?;]{0,75}\b(?:luar negeri|negara lain|internasional)\b/gu,
    ],
    explanation:
      "An international transfer is mentioned. Transfers can be ordinary; review destinations and safeguards.",
    action: review(
      "transfers",
      "Look for transfer destinations, safeguards and a way to ask questions.",
    ),
    skipNegated: true,
    reference: "ico",
  },
  {
    id: "P15",
    mode: "privacy",
    category: "purpose",
    title: "Broad or unspecified purposes",
    weight: 12,
    severity: "medium",
    kind: "concern",
    patterns: [
      /\b(?:for any purpose|any purpose we (?:choose|deem)|other (?:business|commercial) purposes|purposes at our discretion)\b/gu,
      /\b(?:untuk tujuan apa pun|untuk segala tujuan|tujuan lain sesuai kebijakan kami)\b/gu,
    ],
    explanation:
      "Broad purpose wording makes it harder to predict how information may be used.",
    action: review(
      "purpose",
      "Ask which specific purposes apply to your data and whether secondary uses are optional.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
  {
    id: "P16",
    mode: "privacy",
    category: "sharing",
    title: "A no-sale statement is present",
    weight: 0,
    severity: "info",
    kind: "protective",
    patterns: [
      /\b(?:do not|never|will not|don't) sell\b[^.!?;]{0,45}\b(?:data|personal information)\b/gu,
      /\btidak (?:akan )?menjual\b[^.!?;]{0,45}\b(?:data|informasi pribadi)\b/gu,
    ],
    explanation:
      "This statement rules out sale in its wording. It does not rule out all other sharing or verify actual practice.",
    action: sharing,
    reference: "ico",
  },
];
