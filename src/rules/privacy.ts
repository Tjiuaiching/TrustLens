import type { RecommendedAction, RiskRule } from "../types/analysis";
import { clauseAt, isNegated } from "../engines/shared/text";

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
    title: "Data collection or service access disclosed",
    weight: 0,
    severity: "info",
    kind: "disclosed",
    patterns: [
      /\b(?:collect|gather|process)\b[^.!?;]{0,80}\b(?:contact|email|name|phone|device|ip address|payment|financial)\b/gu,
      /\b(?:mengumpulkan|memproses)\b[^.!?;]{0,80}\b(?:kontak|email|nama|telepon|perangkat|alamat ip|pembayaran|keuangan)\b/gu,
      /\b(?:access(?:es)?|use[sd]?|process(?:es)?)\b[^.!?;]{0,65}\b(?:camera|microphone|location|images?|audio)\b/gu,
      /\b(?:mengakses|menggunakan|memproses)\b[^.!?;]{0,65}\b(?:kamera|mikrofon|lokasi|foto|gambar|audio)\b/gu,
    ],
    explanation:
      "The text describes data collection or service access such as a camera permission. These can be ordinary operations; review purpose and user choice. The observation adds no concern points and does not establish harm or unlawfulness.",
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
      /\b(?:business|commercial|advertising|marketing)\s+partners\b[^.!?;]{0,100}\b(?:receive|obtain|access)\b/gu,
    ],
    condition: (context, match) =>
      !/\bpartners\b[^.!?;]{0,100}\b(?:receive|obtain|access)\b/u.test(match) ||
      /\b(?:advertising|advertis(?:ers|ements)|marketing|personaliz(?:e|ed|ation)|tailored?\s+offers|commercial\s+content)\b/u.test(
        context,
      ),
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
      /\b(?:share|disclose|provide)\b[^.!?;]{0,80}\b(?:business partners|commercial partners|affiliates)\b/gu,
      /\b(?:information|data|records|identifiers)\b[^.!?;]{0,70}\b(?:made available|disclosed|provided|transferred|sent)\b[^.!?;]{0,60}\b(?:partners|affiliates|providers|third parties)\b/gu,
      /\b(?:business|commercial)\s+partners\b[^.!?;]{0,60}\b(?:receive|obtain)\b/gu,
      /\b(?:informasi|data)\b[^.!?;]{0,65}\b(?:diteruskan|dibagikan|diberikan)\b[^.!?;]{0,60}\b(?:mitra|afiliasi|pihak ketiga)\b/gu,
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
      /\bpersonaliz(?:e|ed|ing|ation)\b[^.!?;]{0,55}\b(?:offers?|content)\b[^.!?;]{0,45}\bacross\s+(?:services|applications|sites)\b/gu,
      /\bpersonalisasi\b[^.!?;]{0,60}\blintas\s+(?:layanan|aplikasi|situs)\b/gu,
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
      /\b(?:deleted|retained|stored|removed)\b[^.!?;]{0,65}\b\d+\s+(?:days?|months?|years?)\b/gu,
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
      /\b(?:berubah|diperbarui)\b[^.!?;]{0,85}\b(?:tanpa\s+(?:pemberitahuan|notifikasi))\b/gu,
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
      /\b(?:perpetual|irrevocable|unlimited)\b[^.!?;]{0,160}\b(?:licen[cs]e|rights?)\b/gu,
      /\b(?:lisensi|hak)\b[^.!?;]{0,120}\b(?:abadi|selamanya|tidak dapat dicabut|tanpa batas)\b/gu,
      /(?<!non[- ])\b(?:transferable|sublicensable)\b[^.!?;]{0,120}\b(?:commercially exploit|commercial exploitation|(?<!non[- ])sublicensable|surviv(?:e|ing) termination)\b/gu,
      /\b(?:dapat dialihkan|disublisensikan)\b[^.!?;]{0,90}\b(?:eksploitasi komersial|setelah penutupan akun)\b/gu,
    ],
    explanation:
      "Broad or lasting content rights may extend beyond delivering the service. Read what content and uses the license covers.",
    action: review(
      "content",
      "Review the license scope and whether deleting content ends the provider’s usage rights.",
    ),
    skipNegated: false,
    condition: (_context, match, location) =>
      !location ||
      !isNegated(
        clauseAt(location.text, location.start, location.end).before,
        match.replace(/tidak dapat dicabut/gu, "irrevocable"),
      ),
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
      /\b(?:for any (?:business|commercial) purpose|(?:business|commercial) purposes?\s+(?:we\s+)?(?:consider appropriate|choose|decide)|kepentingan komersial\b[^.!?;]{0,70}\bkeperluan lain\b[^.!?;]{0,45}\bkami tentukan)\b/gu,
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
      /\b(?:information|data)\s+(?:is|are)\s+not\s+sold\b/gu,
    ],
    explanation:
      "This statement rules out sale in its wording. It does not rule out all other sharing or verify actual practice.",
    action: sharing,
    reference: "ico",
  },
  {
    id: "P17",
    mode: "privacy",
    category: "control",
    title: "Purpose, consent or local-processing safeguard stated",
    weight: 0,
    severity: "info",
    kind: "protective",
    patterns: [
      /\b(?:processed|processing)\s+(?:(?:locally|only)\s+)?(?:on\s+your\s+device|locally)\b/gu,
      /\b(?:not uploaded|stay(?:s)? on your device)\b[^.!?;]{0,85}\b(?:unless|choose|consent)\b/gu,
      /\b(?:only when|only after)\s+you\s+(?:choose|consent|tap)\b/gu,
      /\bdiproses\s+(?:(?:secara\s+)?lokal\s+)?(?:di perangkat|secara lokal)\b/gu,
      /\b(?:unggah\w*|upload\w*)\b[^.!?;]{0,70}\b(?:persetujuan|memilih)\b/gu,
      /\b(?:only|solely)\s+to\s+(?:provide|deliver|complete)\b/gu,
    ],
    explanation:
      "The clause states a purpose limitation, local processing or user choice. This describes wording only; it does not verify implementation or cancel other concerning clauses.",
    action: review(
      "safeguard",
      "Check what the limitation covers, how consent is obtained and whether exceptions apply.",
    ),
    skipNegated: true,
    condition: (_context, match) =>
      !/\b(?:without\s+(?:your\s+)?consent|tanpa\s+persetujuan)\b/u.test(match),
    reference: "prototype",
  },
  {
    id: "P18",
    mode: "privacy",
    category: "changes",
    title: "Policy-change notification is described",
    weight: 0,
    severity: "info",
    kind: "protective",
    patterns: [
      /\bchanges\s+to\s+(?:this|the|our)\s+policy\b[^.!?;]{0,70}\b(?:communicated|notified|email)\b/gu,
      /\b(?:notify|inform|email)\s+you\b[^.!?;]{0,70}\b(?:changes|updates)\b/gu,
      /\b(?:memberi tahu|memberitahukan|mengirim notifikasi)\b[^.!?;]{0,70}\bperubahan\b/gu,
    ],
    explanation:
      "A notification process is mentioned. Check timing and delivery; the statement does not establish that notifications are effective or legally sufficient.",
    action: review(
      "changes",
      "Check how policy changes are communicated and when new terms take effect.",
    ),
    skipNegated: true,
    reference: "prototype",
  },
];
