// Only sanitized or fictional examples. Never replace these with private messages.
export const OWNER_PHISHING = `dukungan teknis

Estimado /a : student@example.edu

Perhatian: Kami mendapati aktivitas yang tidak biasa
pada akun email Anda; mohon segera lakukan verifikasi.

Silakan periksa tautan berikut :

https://89fa4402.r54w55etsr.pages.example/`;

export interface PhishingFixture {
  id: string;
  text: string;
  expected: string[];
  absent?: string[];
  maxScore?: number;
}
export const PHISHING_FIXTURES: PhishingFixture[] = [
  {
    id: "owner-sanitized-id",
    text: OWNER_PHISHING,
    expected: ["S01", "S02", "S08", "S09", "U04", "C02"],
    absent: ["S03", "S04", "C01", "C04"],
  },
  {
    id: "english-account",
    text: "Technical support\nWe detected unusual account activity. Verify your account immediately using this link:\n\nhttps://a82b491c.r74k19z8.portal.example/verify",
    expected: ["S01", "S02", "S08", "S09", "U04", "C02"],
  },
  {
    id: "mixed-language",
    text: "Tim IT\nPerhatian: suspicious login activity on your account. Segera konfirmasi identitas Anda. Follow the link below:\n\nhttps://account-review.campus.example/",
    expected: ["S01", "S02", "S08", "S09", "C02"],
  },
  {
    id: "university-account",
    text: "administrator email\nKami menemukan percobaan login tidak dikenal pada akun Anda. Silakan validasi akun email. Akses halaman berikut:\n\nhttps://mail-check.university.example/",
    expected: ["S02", "S08", "S09", "C02"],
  },
  {
    id: "fake-helpdesk",
    text: "IT helpdesk\nUnauthorized access detected on your account. Confirm your identity. Access the following page:\n\nhttps://account-reset.support.example/",
    expected: ["S02", "S08", "S09", "C02"],
  },
  {
    id: "id-account-problem",
    text: "layanan pelanggan\nAkun Anda bermasalah. Verifikasi akun Anda melalui tautan ini:\nhttps://account-check.service.example/",
    expected: ["S02", "S08", "S09", "C02"],
  },
  {
    id: "id-suspicious-activity",
    text: "dukungan teknis\nKami mendapati aktivitas mencurigakan pada akun Anda. Mohon lakukan verifikasi. Kunjungi laman berikut:\nhttps://review-access.support.example/",
    expected: ["S02", "S08", "S09", "C02"],
  },
  {
    id: "english-email-admin",
    text: "Email administrator\nWe found suspicious login activity. Validate your email account. Verify using this link:\n\nhttps://review.campus.example/",
    expected: ["S02", "S08", "S09", "C02"],
  },
  {
    id: "fictional-recruitment",
    text: "Kami dari tim rekrutmen Studio Rimba. Segera bayar biaya pendaftaran sebelum mulai bekerja. Berikan nomor KTP untuk konfirmasi pekerjaan ini.",
    expected: ["S01", "S04", "S05", "S08", "C03"],
  },
  {
    id: "fictional-marketplace",
    text: "Please transfer the payment outside the platform to a personal account immediately. Do not contact support about this offer.",
    expected: ["S01", "S07", "S10"],
  },
];
export const LEGITIMATE_FIXTURES: PhishingFixture[] = [
  {
    id: "university-maintenance",
    text: "Tim IT kampus mengumumkan pemeliharaan pada hari Sabtu. Kami tidak meminta tindakan pada akun Anda. Jadwal layanan tersedia di portal kampus.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "id-security-alert-app",
    text: "Dukungan teknis\nKami mendeteksi aktivitas yang tidak biasa pada akun Anda. Jika ini bukan Anda, buka aplikasi resmi secara mandiri untuk meninjau aktivitas. Jangan bagikan kata sandi atau OTP.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "en-security-alert-app",
    text: "IT helpdesk\nWe detected unusual account activity. If this was you, no action is needed. Otherwise, review activity in the official application you already use. Never share your password or OTP.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "normal-verification-en",
    text: "Welcome to Fern Study. Please verify your new email address using this link:\nhttps://accounts.fern.example/confirm\nIf you did not sign up, ignore this message.",
    expected: ["S09"],
    absent: ["S02", "S08", "U04", "C02"],
    maxScore: 8,
  },
  {
    id: "normal-verification-id",
    text: "Selamat datang di Kelas Rimba. Silakan verifikasi akun email Anda melalui tautan berikut:\nhttps://accounts.rimba.example/confirm\nJika Anda tidak mendaftar, abaikan pesan ini.",
    expected: ["S09"],
    absent: ["S02", "S08", "U04", "C02"],
    maxScore: 8,
  },
  {
    id: "protective-links-en",
    text: "Technical support reminder: Do not click links in messages claiming unusual account activity. Never verify your account using an unexpected link. Never share your OTP.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "protective-links-id",
    text: "Peringatan dari dukungan teknis: jangan klik link untuk verifikasi akun. Jangan buka tautan yang mengaku menemukan aktivitas mencurigakan. Jangan pernah kirimkan kode verifikasi kepada siapa pun.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "support-without-action",
    text: "Our technical support and email administrator can answer general questions during office hours. This is the weekly campus newsletter.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "official-app-verification",
    text: "Tim IT mengingatkan Anda untuk melakukan verifikasi akun melalui aplikasi resmi yang biasa digunakan. Kami tidak memberikan tautan masuk melalui pesan ini.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "negative-security-claim",
    text: "Email administrator\nWe found no unusual account activity. Please verify your new email address using this link:\nhttps://accounts.campus.example/confirm",
    expected: ["S09"],
    absent: ["S02", "S08", "C02", "U04"],
    maxScore: 8,
  },
  {
    id: "official-app-with-information-url-en",
    text: "Technical support\nWe detected unusual account activity. Verify your account through the official app you already use.\nFor background information: https://a81b72c9.r83k71z2.help.example/\nNever share your OTP.",
    expected: [],
    maxScore: 0,
  },
  {
    id: "official-app-with-information-url-id",
    text: "Administrator email\nKami mendeteksi aktivitas mencurigakan. Lakukan verifikasi akun Anda melalui aplikasi resmi yang biasa digunakan.\nInformasi lebih lanjut: https://a81b72c9.r83k71z2.bantuan.example/\nJangan bagikan OTP.",
    expected: [],
    maxScore: 0,
  },
  ...["pages.dev", "github.io", "vercel.app", "netlify.app"].map((host) => ({
    id: `ordinary-shared-host-${host}`,
    text: `Here is our fictional class project: https://a81b72c9.r83k71z2.${host}/. We will discuss it in class tomorrow.`,
    expected: [],
    maxScore: 0,
  })),
];
