import type { AnalysisMode } from "../types/analysis";

export interface Example {
  id: string;
  mode: AnalysisMode;
  title: string;
  language: "EN" | "ID";
  text: string;
  scope?: "full" | "excerpt";
}
export const EXAMPLES: Example[] = [
  {
    id: "bank",
    mode: "scam",
    title: "Bank verification request",
    language: "EN",
    text: "URGENT: This is the Northstar Bank support team. Your account will be suspended within 30 minutes. Click this link to verify: https://verify.northstar-support.example/login. Send your OTP and password immediately to confirm your identity. Do not tell anyone about this security check.",
  },
  {
    id: "job",
    mode: "scam",
    title: "Tawaran pekerjaan",
    language: "ID",
    text: "Selamat! Anda diterima bekerja di Studio Awan, lowongan pekerjaan jarak jauh dengan gaji tinggi. Kami dari tim rekrutmen. Segera kirim biaya pendaftaran Rp250.000 ke rekening pribadi sebelum mulai bekerja. Kirim foto KTP Anda untuk konfirmasi. Kesempatan terakhir hari ini juga.",
  },
  {
    id: "prize",
    mode: "scam",
    title: "Unexpected prize",
    language: "EN",
    text: "Congratulations, you have won a prize from Maple Rewards! Claim your cash prize today. Pay a processing fee to claim your reward, then send your verification code immediately. Open this link: https://short.example/prize.",
  },
  {
    id: "marketplace",
    mode: "scam",
    title: "Marketplace payment",
    language: "EN",
    text: "Thanks for buying my camera on Cedar Market. Please transfer the payment outside the platform to my personal account. Act now to reserve it. Do not contact support; they will delay the order. Send the receipt here.",
  },
  {
    id: "reminder",
    mode: "scam",
    title: "Ordinary payment reminder",
    language: "EN",
    text: "Hello Maya, this is a reminder to please pay your monthly subscription by Friday. You can review the invoice in your usual account dashboard. If you have already paid, thank you and please disregard this reminder. — Paperbird Studio",
  },
  {
    id: "otp-warning",
    mode: "scam",
    title: "Protective security warning",
    language: "EN",
    text: "A security reminder from Harbor Bank: never share your OTP, password or PIN with anyone. We will not ask you to send your verification code. Do not click unexpected links. If you need help, use the official app or the number on your card.",
  },
  {
    id: "advertising",
    mode: "privacy",
    title: "Advertising & broad sharing",
    language: "EN",
    scope: "full",
    text: "Fictional policy — Luma Social. We collect your email, device information and precise location to provide our service. We share personal data with third parties, including advertising partners and data brokers. We may sell your personal information. We use behavioral advertising and cross-service tracking to build a profile of your interests. We retain your information indefinitely. We may use your content to train our models. You grant a perpetual, irrevocable license to your content. We may update this policy without prior notice. We process data internationally for any purpose we choose.",
  },
  {
    id: "transparent",
    mode: "privacy",
    title: "Clear retention & choices",
    language: "EN",
    scope: "full",
    text: "Fictional policy — Paperbird Notes. We collect your name and email to provide your account and deliver requested notifications. We share data with service providers only to operate the service. We do not sell your data. We do not use behavioral advertising or cross-service tracking. We keep account information until account closure and delete backups after 30 days. You can access, correct or delete your data and withdraw your consent in settings. We use essential cookies for sign-in. We notify you by email before we update this policy. Your content remains yours; we do not use your content for model training. We do not transfer data outside your country.",
  },
  {
    id: "retention",
    mode: "privacy",
    title: "Unclear retention",
    language: "EN",
    scope: "full",
    text: "Fictional policy — Fern Calendar. We collect your email address to provide calendar reminders. We retain your data for as long as necessary for our business purposes. We share information with service providers to deliver notifications. Contact our privacy team if you have questions.",
  },
  {
    id: "no-sale",
    mode: "privacy",
    title: "Explicit no-sale statement",
    language: "EN",
    scope: "full",
    text: "Fictional policy — Pebble Mail. We collect your email to provide the service. We do not sell your personal data. We share information with service providers to deliver your messages. We retain logs for 14 days. You can request deletion of your account from settings.",
  },
  {
    id: "excerpt",
    mode: "privacy",
    title: "A single policy excerpt",
    language: "EN",
    scope: "excerpt",
    text: "Fictional excerpt — Cedar Maps, location section only. We collect precise location information when you enable nearby search, to provide local results. You can disable location access through your device settings. This excerpt does not include the remaining policy sections.",
  },
  {
    id: "id-policy",
    mode: "privacy",
    title: "Kebijakan privasi",
    language: "ID",
    scope: "full",
    text: "Kebijakan fiktif — Catatan Awan. Kami mengumpulkan nama, email dan informasi perangkat untuk menyediakan layanan. Kami membagikan data pribadi kepada mitra iklan dan pihak ketiga untuk pemasaran. Kami menggunakan iklan berbasis perilaku. Kami menyimpan data tanpa batas waktu. Anda dapat mengakses dan memperbaiki data melalui pengaturan. Kami tidak menjual data pribadi Anda. Kami dapat mengubah kebijakan tanpa pemberitahuan dan memproses data di luar negeri.",
  },
];
