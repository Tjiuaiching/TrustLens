import type { RecommendedAction, RiskRule } from "../types/analysis";
import {
  SECURITY_SCARE,
  TECHNICAL_AUTHORITY,
  ACCOUNT_VERIFICATION,
  LINK_DIRECTIVE,
  authorityRequest,
  contextualScare,
  contextualLink,
  ACCOUNT_CHANGE,
  DELIVERY_CONSEQUENCE,
  FAMILIAR_IDENTITY,
  contactRestriction,
} from "../engines/scam/context";

const verify: RecommendedAction = {
  id: "verify",
  text: "Verify the message using a phone number or app you already know is official. Avoid contact details supplied in the message.",
  priority: 2,
};
const credentials: RecommendedAction = {
  id: "credentials",
  text: "Do not send passwords, PINs or verification codes. If you already shared one, secure the account through the official service.",
  priority: 1,
};
const payment: RecommendedAction = {
  id: "payment",
  text: "Pause the payment. Confirm the recipient and reason independently before sending money.",
  priority: 1,
};
const link: RecommendedAction = {
  id: "link",
  text: "Open the service through its official app or a known address instead of using the supplied link.",
  priority: 2,
};
const hasRequest = (context: string) =>
  /\b(?:send|share|provide|enter|confirm|reply|give|tell|submit|verify|kirim|bagikan|berikan|masukkan|sebutkan|konfirmasi|balas|verifikasi)\b/u.test(
    context,
  );

export const SCAM_RULES: RiskRule[] = [
  {
    id: "S01",
    mode: "scam",
    category: "urgency",
    title: "Pressure to act quickly",
    weight: 12,
    severity: "medium",
    kind: "indicator",
    patterns: [
      /\b(?:act now|immediately|urgent(?:ly)?|right now|within \d+ (?:minutes?|hours?)|last chance|expires? (?:today|in \d+ minutes?))\b/gu,
      /\b(?:segera|sekarang juga|darurat|dalam \d+ (?:menit|jam)|kesempatan terakhir|hari ini juga)\b/gu,
    ],
    explanation:
      "A short deadline can leave less time to check a request. Urgency alone does not establish fraud.",
    action: verify,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S02",
    mode: "scam",
    category: "threat",
    title: "Threats or contextual account and delivery pressure",
    weight: 18,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:account|access|funds|card)\s+(?:will be |has been |is |may be |will |be )?(?:permanently )?(?:suspended|blocked|closed|frozen|terminated)\b/gu,
      /\b(?:akun|rekening|kartu)\s+(?:anda )?(?:akan |telah |segera )?(?:diblokir|ditutup|dibekukan|dinonaktifkan)\b/gu,
      /\b(?:face arrest|legal action against you|pay a penalty|denda tambahan|ancaman penangkapan)\b/gu,
      SECURITY_SCARE,
      ACCOUNT_CHANGE,
      DELIVERY_CONSEQUENCE,
    ],
    condition: contextualScare,
    contextRadius: 600,
    explanation:
      "Consequences can pressure a recipient into acting. Security scares or account changes need nearby verification/link context and a supplied URL; parcel-return wording needs an address-update request and URL. Legitimate notifications can look similar. Sender identity is not verified.",
    action: verify,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S03",
    mode: "scam",
    category: "credentials",
    title: "Request for a secret or verification code",
    weight: 28,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:send|share|provide|enter|reply with|give|tell me|submit|confirm)\b[^.!?;]{0,65}?\b(?:otp|one.time (?:password|code)|password|pin|verification code|banking (?:login|credentials))\b/gu,
      /\b(?:kirim(?:kan)?|mengirim(?:kan)?|bagikan|membagikan|berikan|memberikan|masukkan|sebutkan|balas dengan|konfirmasi)\b[^.!?;]{0,65}?\b(?:otp|kata sandi|sandi|pin|kode (?:verifikasi|rahasia)|password)\b/gu,
      /\b(?:otp|password|verification code|pin|kode verifikasi|kata sandi)\b[^.!?;]{0,35}?\b(?:required|needed|dibutuhkan|diperlukan)\b/gu,
    ],
    explanation:
      "A request to disclose a secret can expose an account. Codes can authorize sign-ins or payments.",
    action: credentials,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S04",
    mode: "scam",
    category: "credentials",
    title: "Request for identity or bank details",
    weight: 16,
    severity: "medium",
    kind: "indicator",
    patterns: [
      /\b(?:passport|national id|identity card|credit card (?:number|details)|bank account (?:number|details)|ktp|nik|nomor kartu|data rekening)\b/gu,
    ],
    condition: hasRequest,
    explanation:
      "Identity and financial details deserve extra care when requested through an unsolicited message.",
    action: verify,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S05",
    mode: "scam",
    category: "financial",
    title: "Advance fee or payment to unlock a benefit",
    weight: 24,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:upfront (?:fee|payment)|advance (?:fee|payment)|registration fee|processing fee|activation fee|deposit (?:to|before)|pay[^.!?;]{0,35}(?:to claim|to receive|to unlock|before (?:starting|receiving)))\b/gu,
      /\b(?:biaya (?:pendaftaran|administrasi|aktivasi)|bayar (?:dulu|terlebih dahulu)|transfer[^.!?;]{0,40}(?:untuk (?:klaim|menerima)|sebelum (?:bekerja|mulai)))\b/gu,
      /\b(?:refundable\s+)?(?:deposit|payment|pembayaran|setoran)\b[^.!?;]{0,75}\b(?:aktivasi\s+akun\s+kerja|before\s+(?:you\s+can\s+)?start(?:ing)?\s+work|sebelum\s+(?:mulai|bekerja))\b/gu,
      /\bsebelum\s+onboarding\b[^.!?;]{0,65}\b(?:deposit|payment|pembayaran)\b/gu,
    ],
    explanation:
      "Paying before receiving a job, prize or promised benefit is a pattern worth checking independently.",
    action: payment,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S06",
    mode: "scam",
    category: "financial",
    title: "Guaranteed returns or an unexpected prize",
    weight: 18,
    severity: "medium",
    kind: "indicator",
    patterns: [
      /\b(?:guaranteed (?:profit|returns?)|risk.free investment|you (?:have )?won|selected (?:as (?:a |the )?winner|for a (?:cash )?prize)|claim your (?:cash |free )?prize)\b/gu,
      /\b(?:keuntungan (?:pasti|dijamin)|profit dijamin|tanpa risiko|anda (?:telah )?memenangkan|terpilih sebagai pemenang|klaim hadiah)\b/gu,
      /\b(?:tidak\s+ada\s+risiko\s+kerugian|no\s+risk\s+of\s+loss|zero[- ]risk\s+investment|guarantee\s+(?:your\s+)?profits?|menjamin\s+(?:profit|keuntungan))\b/gu,
    ],
    explanation:
      "Unexpected rewards and guaranteed returns are commonly used to attract attention. Check the offer before responding.",
    action: verify,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S07",
    mode: "scam",
    category: "financial",
    title: "Payment outside normal protections",
    weight: 20,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:pay|send|transfer)\b[^.!?;]{0,50}\b(?:gift cards?|cryptocurrency|crypto wallet|outside (?:the )?(?:platform|marketplace)|personal account)\b/gu,
      /\b(?:bayar|kirim|transfer)\b[^.!?;]{0,50}\b(?:di luar (?:platform|aplikasi)|rekening pribadi|dompet kripto|kartu hadiah)\b/gu,
    ],
    explanation:
      "Unusual payment methods or leaving a marketplace can reduce the protections available if something goes wrong.",
    action: payment,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S08",
    mode: "scam",
    category: "impersonation",
    title: "Claimed authority or familiar identity",
    weight: 8,
    severity: "low",
    kind: "indicator",
    patterns: [
      /\b(?:we (?:are|represent)|i am (?:from|with)|this is|official (?:message|notice|support) from)\s+(?:the )?(?:[\p{L}]+\s+){0,3}(?:bank|government|tax office|support team|recruitment team|customer (?:service|support))\b/gu,
      /\b(?:kami (?:dari|adalah|mewakili)|saya dari|pesan resmi dari)\s+(?:[\p{L}]+\s+){0,3}(?:bank|pajak|pemerintah|tim rekrutmen|layanan pelanggan)\b/gu,
      TECHNICAL_AUTHORITY,
      FAMILIAR_IDENTITY,
    ],
    condition: authorityRequest,
    contextRadius: 180,
    explanation:
      "An authority or support role appears near a request, or a familiar identity is paired with changed-phone context and a money request. Bare support roles need security/verification-link context or a sensitive action. These combinations call for independent confirmation; text cannot authenticate identity or establish impersonation.",
    action: verify,
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S09",
    mode: "scam",
    category: "links",
    title: "Request to follow a link",
    weight: 8,
    severity: "low",
    kind: "indicator",
    patterns: [LINK_DIRECTIVE, ACCOUNT_VERIFICATION],
    condition: contextualLink,
    contextRadius: 600,
    explanation:
      "A link direction, or an account-verification request near a supplied URL, can redirect the next step. Ordinary verification emails can match this low-weight indicator too. The destination has not been visited or verified; prefer a channel you already know.",
    action: link,
    skipNegated: false,
    reference: "ftc",
  },
  {
    id: "S10",
    mode: "scam",
    category: "secrecy",
    title: "Discourages independent verification",
    weight: 15,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:do not tell anyone|don't tell anyone|keep (?:this|it) (?:a )?secret|do not contact (?:the )?(?:bank|support|police)|don't (?:call|contact) (?:the )?bank)\b/gu,
      /\b(?:jangan (?:beri tahu|beritahu|ceritakan)(?: (?:siapa pun|siapapun|orang lain))?|rahasiakan (?:ini|pesan ini)|jangan hubungi (?:bank|polisi|layanan pelanggan))\b/gu,
      /\b(?:jangan\s+(?:telepon|hubungi)\s+nomor\s+(?:lama|sebelumnya)|(?:don't|do not)\s+(?:call|contact)\s+(?:my|the)\s+old\s+number)\b/gu,
    ],
    condition: contactRestriction,
    contextRadius: 600,
    explanation:
      "Isolation can stop someone from getting a second opinion or checking a sender’s identity.",
    action: {
      id: "second-opinion",
      text: "Ask someone you trust for a second opinion and verify through an independent channel.",
      priority: 2,
    },
    reference: "prototype",
  },
  {
    id: "S11",
    mode: "scam",
    category: "installation",
    title: "Request to install software or allow remote access",
    weight: 25,
    severity: "high",
    kind: "indicator",
    patterns: [
      /\b(?:install|download)\b[^.!?;]{0,55}\b(?:apk|remote (?:access|support)|screen.sharing|application from|app from|attachment)\b/gu,
      /\b(?:allow|grant|give)\b[^.!?;]{0,35}\b(?:remote (?:access|control)|screen access)\b/gu,
      /\b(?:pasang|unduh|instal)\b[^.!?;]{0,55}\b(?:apk|aplikasi dari|lampiran|akses jarak jauh)\b/gu,
      /\b(?:berikan|izinkan)\b[^.!?;]{0,35}\b(?:akses jarak jauh|kendali layar|kontrol perangkat)\b/gu,
    ],
    explanation:
      "Software installation and device access can expose more than the original message suggests.",
    action: {
      id: "installation",
      text: "Do not install the supplied file or grant device access. Check any support request through the official service.",
      priority: 1,
    },
    skipNegated: true,
    reference: "ftc",
  },
  {
    id: "S12",
    mode: "scam",
    category: "financial",
    title: "Short-term financial projection stated",
    weight: 0,
    severity: "info",
    kind: "indicator",
    patterns: [
      /\b(?:dana|modal|uang|setoran|investasi)\b[^!?;\n]{0,100}?\b(?:berkembang menjadi|menjadi|berlipat)\b[^!?;\n]{0,85}?\bdalam\s+(?:\d+|satu|dua|tiga|empat|lima|tujuh)\s+(?:jam|hari|minggu)\b/gu,
      /\b(?:turn|grow|double|triple)\b[^!?;\n]{0,100}?\b(?:in|within)\s+(?:\d+|two|three|four|five|seven)\s+(?:hours?|days?|weeks?)\b/gu,
    ],
    condition: (context) =>
      /(?:rp\s*\d|[$£€]\s*\d|\d\s*(?:rupiah|dollars?|pounds?))/u.test(context),
    explanation:
      "The wording projects money growing over a short period. Figures, currencies, separators and implied returns have not been validated or calculated. This informational observation adds no points; compare assumptions and independently verify any offer.",
    action: {
      id: "projection",
      text: "Check the stated amounts, currency, timeframe and assumptions. Do not treat projections as guaranteed results.",
      priority: 3,
    },
    skipNegated: true,
    reference: "prototype",
  },
];
