import type { Locale } from "./messages";
export const documentMessages = {
  "method.interpretation": {
    en: "Language identification, domain relevance and risk matching are separate checks. Uncertain supported fragments receive an explicit partial-analysis notice. Locally attributed stories and educational requests can be shown as informational observations with their original rule weight excluded; direct requests elsewhere still count. Financial projections and stated privacy safeguards are informational, not safety or legal assessments. These heuristics can still misread context.",
    id: "Pengenalan bahasa, relevansi bidang dan pencocokan risiko diperiksa terpisah. Bagian yang dikenali saat bahasa belum pasti diberi keterangan analisis sebagian. Cerita yang jelas mengutip pihak lain dan contoh edukasi dapat ditampilkan sebagai informasi dengan bobot aturan aslinya tidak diterapkan; permintaan langsung di bagian lain tetap dihitung. Proyeksi keuangan dan perlindungan privasi yang disebutkan bersifat informasional, bukan penilaian keamanan atau hukum. Heuristik ini tetap bisa salah membaca konteks.",
  },
  "about.summary": { en: "Privacy at a glance", id: "Ringkasan privasi" },
  "about.summaryLocal": {
    en: "Local analysis in your browser",
    id: "Analisis lokal di browser",
  },
  "about.summaryAccount": { en: "No account required", id: "Tanpa akun" },
  "about.summaryUpload": {
    en: "No submitted-text uploads for analysis",
    id: "Tanpa unggahan teks untuk analisis",
  },
  "about.summaryHistory": {
    en: "No persistent message storage",
    id: "Tanpa penyimpanan pesan permanen",
  },
  "about.credit": {
    en: "An Acecoops project for UREEKA General Member Recruitment.",
    id: "Proyek Acecoops untuk UREEKA General Member Recruitment.",
  },
  "method.engine": { en: "Engine {version}", id: "Mesin versi {version}" },
  "method.title": { en: "No black box.", id: "Tanpa kotak hitam." },
  "method.subtitle": { en: "Just a closer look.", id: "Mari cermati bersama." },
  "method.intro": {
    en: "Every score starts with a rule. Every finding comes with evidence. Here’s what TrustLens can tell you, and where its limits begin.",
    id: "Setiap skor berawal dari aturan. Setiap temuan disertai bukti. Kenali hal yang dapat dijelaskan TrustLens beserta batasannya.",
  },
  "method.onPage": { en: "On this page", id: "Di halaman ini" },
  "method.score": { en: "The score", id: "Tentang skor" },
  "method.rules": { en: "Rules & weights", id: "Aturan & bobot" },
  "method.coverage": { en: "Policy coverage", id: "Cakupan kebijakan" },
  "method.limits": { en: "Known limitations", id: "Batasan yang diketahui" },
  "method.sources": { en: "Sources", id: "Sumber" },
  "method.transparent": {
    en: "Transparent by design",
    id: "Dirancang secara terbuka",
  },
  "method.patterns": {
    en: "Patterns, explained in context.",
    id: "Pola dijelaskan dalam konteks.",
  },
  "method.process": {
    en: "TrustLens uses deterministic English and Indonesian rules, not a generative AI model. Your browser normalizes text, looks for contextual patterns, parses URL structure offline and extracts the exact original evidence. No external service receives your input.",
    id: "TrustLens memakai aturan deterministik bahasa Inggris dan Indonesia, bukan model AI generatif. Browser menormalisasi teks, mencari pola dalam konteks, mengurai struktur URL secara lokal, lalu mengambil bukti asli secara persis. Tidak ada layanan eksternal yang menerima teksmu.",
  },
  "method.step1.title": { en: "Read the text.", id: "Baca teks." },
  "method.step1.body": {
    en: "Unicode compatibility normalization (NFKC) and case folding help match variations. A character map preserves original UTF-16 offsets.",
    id: "Normalisasi kompatibilitas Unicode (NFKC) dan penyamaan huruf besar-kecil membantu mencocokkan variasi. Peta karakter menjaga posisi UTF-16 dalam teks asli.",
  },
  "method.step2.title": { en: "Check context.", id: "Periksa konteks." },
  "method.step2.body": {
    en: "Nearby wording and basic negation checks reduce obvious false positives. “Never share your OTP” is treated differently from “Send your OTP now.”",
    id: "Teks di sekitarnya dan pemeriksaan negasi dasar mengurangi penandaan keliru yang jelas. “Jangan pernah bagikan OTP” diperlakukan berbeda dari “Kirim OTP sekarang.”",
  },
  "method.step3.title": {
    en: "Keep the evidence.",
    id: "Simpan bukti dalam hasil.",
  },
  "method.step3.body": {
    en: "Each rule creates one observation with up to three exact spans. Repetition never multiplies the rule’s weight.",
    id: "Setiap aturan menghasilkan satu pengamatan dengan maksimal tiga rentang teks yang persis. Pengulangan tidak menggandakan bobot aturan.",
  },
  "method.step4.title": {
    en: "Add bounded weights.",
    id: "Jumlahkan bobot dengan batas.",
  },
  "method.step4.body": {
    en: "Category caps limit accumulation; combinations can add points when indicators occur nearby.",
    id: "Batas kategori membatasi akumulasi. Gabungan indikator dapat menambah poin jika indikator muncul berdekatan.",
  },
  "method.links": {
    en: "Analyzed links are plain text. TrustLens never visits, fetches, resolves or opens their destinations.",
    id: "Tautan yang dianalisis berupa teks biasa. TrustLens tidak mengunjungi, mengambil konten, menelusuri, atau membuka tujuannya.",
  },
  "method.number": {
    en: "What the number means.",
    id: "Makna di balik angka.",
  },
  "method.meaning": {
    en: "The risk indicator score for messages and concern score for policies describe matched wording. Neither is a probability, confidence measure or safety rating.",
    id: "Skor indikator risiko untuk pesan dan skor tingkat kekhawatiran untuk kebijakan menjelaskan teks yang cocok dengan aturan. Keduanya bukan probabilitas, ukuran keyakinan, atau peringkat keamanan.",
  },
  "method.formula": {
    en: "total before cap = sum(capped category contributions)\nfinal score = min(100, total before cap)",
    id: "total sebelum batas = jumlah(kontribusi kategori setelah dibatasi)\nskor akhir = min(100, total sebelum batas)",
  },
  "method.capsBody": {
    en: "Combined signals form their own category capped at 40. Within a category, rules receive weight in the documented rule order, up to the cap. Results show base and applied weights. Score breakdown traces each contribution to evidence; combined signals are counted once in their own category.",
    id: "Gabungan indikator membentuk kategori tersendiri dengan batas 40. Dalam setiap kategori, bobot diterapkan sesuai urutan aturan yang didokumentasikan hingga mencapai batas. Hasil menampilkan bobot awal dan bobot yang diterapkan. Rincian skor menghubungkan kontribusi dengan bukti. Gabungan indikator hanya dihitung sekali dalam kategorinya.",
  },
  "method.example": {
    en: "Example: urgency (12) + a secret request (28) + their compound rule (15) = 55 / 100, elevated concern, assuming no other rules match.",
    id: "Contoh: desakan waktu (12) + permintaan rahasia (28) + aturan gabungannya (15) = 55 / 100, indikasi risiko meningkat, dengan asumsi tidak ada aturan lain yang cocok.",
  },
  "method.prototype": {
    en: "Weights, caps and thresholds are original prototype design decisions. They are not scientifically validated and are not endorsed by the reference organizations.",
    id: "Bobot, batas, dan ambang merupakan keputusan desain prototipe ini. Nilainya belum divalidasi secara ilmiah dan tidak didukung secara resmi oleh organisasi rujukan.",
  },
  "method.active": { en: "The active rules.", id: "Aturan yang digunakan." },
  "method.zero": {
    en: "Zero-point observations describe disclosed practices or protective wording. They do not reduce concern points, and they do not verify how a provider behaves.",
    id: "Pengamatan tanpa poin menjelaskan praktik yang diungkapkan atau teks tentang perlindungan. Pengamatan ini tidak mengurangi poin kekhawatiran dan tidak memverifikasi perilaku penyedia layanan.",
  },
  "method.scamRules": {
    en: "Scam indicators",
    id: "Indikator pesan mencurigakan",
  },
  "method.privacyRules": {
    en: "Privacy observations",
    id: "Pengamatan privasi",
  },
  "method.caption": {
    en: "{mode}: rules and weights",
    id: "{mode}: aturan dan bobot",
  },
  "method.observation": { en: "Observation", id: "Pengamatan" },
  "method.weight": { en: "Weight", id: "Bobot" },
  "method.urls": {
    en: "Offline URL structure",
    id: "Struktur URL secara lokal",
  },
  "method.urlsBody": {
    en: "U01 shortened host: 12. U02 numeric address: 14. U03 punycode hostname: 10. U04 embedded user information, more than five hostname labels or a URL longer than 220 characters: 12. URL findings share the link category cap of 22. A hostname’s reputation is never checked.",
    id: "U01 host pemendek tautan: 12. U02 alamat numerik: 14. U03 nama host punycode: 10. U04 informasi pengguna tertanam, lebih dari lima bagian nama host, atau URL lebih dari 220 karakter: 12. Temuan URL memakai batas kategori tautan sebesar 22. Reputasi nama host tidak pernah diperiksa.",
  },
  "method.contextual": {
    en: "U04 also observes two adjacent opaque-looking subdomains near both a security scare and a verification request. Shared hosting is not inherently suspicious. New security-pressure and verification-link checks use nearby context across paragraphs (up to 600 characters on each side); bare support roles require that combination or a sensitive action. Instructions to verify through an official app are excluded unless the same clause also directs use of a link. Ordinary verification links may produce only the low-weight S09 observation. These checks cannot authenticate a sender or establish fraud.",
    id: "U04 juga mengamati dua subdomain berurutan yang tampak acak di dekat peringatan keamanan dan permintaan verifikasi. Hosting bersama tidak serta-merta mencurigakan. Pemeriksaan baru atas tekanan keamanan dan tautan verifikasi memakai konteks antarparagraf (hingga 600 karakter di setiap sisi); penyebutan peran dukungan saja memerlukan gabungan itu atau tindakan sensitif. Instruksi verifikasi melalui aplikasi resmi dikecualikan, kecuali klausa yang sama juga mengarahkan penggunaan tautan. Tautan verifikasi biasa dapat menghasilkan hanya pengamatan S09 berbobot rendah. Pemeriksaan ini tidak mengautentikasi pengirim atau memastikan penipuan.",
  },
  "method.combined": {
    en: "Combined message signals",
    id: "Gabungan indikator pesan",
  },
  "method.points": { en: "{count} points", id: "{count} poin" },
  "method.proximity": {
    en: "Supporting findings must occur within 600 original-text characters. Job context must also appear within 180 characters of fee evidence. This is a proximity heuristic, not semantic understanding.",
    id: "Temuan pendukung harus muncul dalam jarak 600 karakter teks asli. Konteks pekerjaan juga harus muncul dalam jarak 180 karakter dari bukti biaya. Ini adalah heuristik kedekatan, bukan pemahaman makna.",
  },
  "method.categoryCaps": { en: "Category caps", id: "Batas kategori" },
  "method.disclosure": {
    en: "Disclosure is a separate question.",
    id: "Pengungkapan dinilai secara terpisah.",
  },
  "method.topics": {
    en: "Privacy analysis checks nine disclosure topics: collection, recipients, tracking, retention, user controls, policy changes, content usage, international transfers and purposes. Each receives “Detected,” “Not detected in provided text” or “Unclear / needs review.”",
    id: "Analisis privasi memeriksa sembilan topik: pengumpulan, penerima data, pelacakan, penyimpanan, kontrol pengguna, perubahan kebijakan, penggunaan konten, transfer internasional, dan tujuan. Setiap topik diberi status “Terdeteksi”, “Tidak terdeteksi dalam teks yang diberikan”, atau “Belum jelas / perlu ditinjau”.",
  },
  "method.missing": {
    en: "Missing disclosures add zero points. In excerpt mode, an absent topic may appear elsewhere in the complete policy. “Detected” means related wording exists, not that it is complete or legally sufficient. This is not a regulatory compliance checklist.",
    id: "Pengungkapan yang tidak ditemukan menambah nol poin. Dalam mode kutipan, topik yang tidak ditemukan mungkin ada di bagian lain kebijakan lengkap. “Terdeteksi” berarti ada teks terkait, bukan berarti lengkap atau memadai secara hukum. Ini bukan daftar pemeriksaan kepatuhan peraturan.",
  },
  "method.lensLimits": {
    en: "A lens has limits.",
    id: "Setiap lensa memiliki batas.",
  },
  "method.limit1": {
    en: "A low score is never proof of safety. New scams, subtle wording, sarcasm, obfuscation and context can escape these rules.",
    id: "Skor rendah bukan bukti keamanan. Penipuan baru, bahasa halus, sarkasme, penyamaran teks, dan konteks bisa luput dari aturan ini.",
  },
  "method.limit2": {
    en: "Negation handling is deliberately basic. Reported speech, mixed clauses and long dependencies can produce false positives or misses.",
    id: "Penanganan negasi masih sederhana. Kutipan ucapan, klausul campuran, dan hubungan antarkata yang jauh bisa menghasilkan penandaan keliru atau temuan yang terlewat.",
  },
  "method.limit3": {
    en: "English and Indonesian rules are evaluated together. Language uses lexical hints, excluding URLs and email addresses. Uncertain fragments are explicitly labelled partial; unsupported or unrelated input receives no score. Valid unfamiliar language can still be missed.",
    id: "Aturan bahasa Inggris dan Indonesia diperiksa bersama. Bahasa diperkirakan dari kosakata tanpa menghitung URL dan alamat email. Bagian yang belum pasti diberi label analisis sebagian; teks yang tidak didukung atau tidak relevan tidak diberi skor. Bahasa valid yang tidak dikenal tetap bisa terlewat.",
  },
  "method.limit4": {
    en: "URL checks cannot establish reputation, destination contents, ownership or whether a link is harmful.",
    id: "Pemeriksaan URL tidak dapat memastikan reputasi, isi tujuan, kepemilikan, atau bahaya suatu tautan.",
  },
  "method.limit5": {
    en: "Policy wording cannot verify implementation, lawful processing, enforceability or a provider’s trustworthiness.",
    id: "Teks kebijakan tidak dapat membuktikan pelaksanaan, keabsahan pemrosesan, keberlakuan ketentuan, atau kelayakan penyedia layanan untuk dipercaya.",
  },
  "method.limit6": {
    en: "Usually at least 20 characters and four words are required. Recognizable short supported-language text can be inspected from 12 characters and three distinct words. Inputs are limited to 100,000 UTF-16 characters; use excerpts for longer documents.",
    id: "Biasanya diperlukan minimal 20 karakter dan empat kata. Teks singkat dalam bahasa yang dikenali dapat diperiksa mulai 12 karakter dan tiga kata berbeda. Batas teks adalah 100.000 karakter UTF-16; gunakan kutipan untuk dokumen yang lebih panjang.",
  },
  "method.ideas": {
    en: "The ideas behind the rules.",
    id: "Rujukan di balik aturan.",
  },
  "method.sourceIntro": {
    en: "These sources inform general indicators and transparency concepts. TrustLens’s numeric scoring is independent prototype work.",
    id: "Sumber ini menjadi rujukan indikator umum dan konsep transparansi. Skor numerik TrustLens adalah karya prototipe yang dikembangkan secara mandiri.",
  },
  "method.ftcScam": {
    en: "FTC — How to avoid a scam",
    id: "FTC — Cara menghindari penipuan",
  },
  "method.ftcPhishing": {
    en: "FTC — Recognize and avoid phishing",
    id: "FTC — Mengenali dan menghindari phishing",
  },
  "method.ico": {
    en: "ICO — Privacy information and transparency",
    id: "ICO — Informasi privasi dan transparansi",
  },
  "method.affiliation": {
    en: "There is no affiliation or endorsement. ICO guidance is a conceptual reference for disclosure, not a legal verdict about a service.",
    id: "Tidak ada afiliasi atau dukungan resmi. Panduan ICO menjadi rujukan konsep pengungkapan, bukan putusan hukum terhadap suatu layanan.",
  },
  "method.try": { en: "Try the analyzer", id: "Coba analisis pesan" },
  "about.title": { en: "Your trust.", id: "Kepercayaanmu." },
  "about.subtitle": { en: "Your decision.", id: "Keputusanmu." },
  "about.intro": {
    en: "TrustLens helps close the gap between what a digital message says and what it asks you to trust.",
    id: "TrustLens membantu memahami jarak antara isi pesan digital dan hal yang dimintanya untuk kamu percayai.",
  },
  "about.tool": {
    en: "A practical tool for an uncertain digital world.",
    id: "Alat praktis di tengah ketidakpastian dunia digital.",
  },
  "about.context": {
    en: "TrustLens helps students and everyday internet users inspect requests and privacy clauses before deciding what to do. You do not need cybersecurity or legal expertise to follow the evidence.",
    id: "TrustLens membantu mahasiswa dan pengguna internet sehari-hari memeriksa permintaan dan klausul privasi sebelum bertindak. Kamu tidak perlu ahli keamanan siber atau hukum untuk mengikuti buktinya.",
  },
  "about.principle": {
    en: "Both analyzers reduce information asymmetry before a decision. Suspicious requests get context; dense policies become readable observations.",
    id: "Kedua alat analisis membantu mengurangi ketimpangan informasi sebelum mengambil keputusan. Permintaan mencurigakan diberi konteks, sementara kebijakan yang rumit dijabarkan menjadi pengamatan yang mudah dibaca.",
  },
  "about.privacy": {
    en: "Privacy is part of the implementation.",
    id: "Privasi menjadi bagian dari penerapan.",
  },
  "about.localTitle": { en: "Local analysis.", id: "Analisis lokal." },
  "about.local": {
    en: "The browser runs all rules. Submitted text and extracted evidence are never uploaded for analysis.",
    id: "Semua aturan dijalankan di browser. Teks dan bukti yang diambil tidak pernah diunggah untuk analisis.",
  },
  "about.storageTitle": {
    en: "Only your language preference is saved.",
    id: "Hanya pilihan bahasa yang disimpan.",
  },
  "about.storage": {
    en: "Local storage contains only the interface language (EN or ID). There is no account, saved message history or database. Text and results stay in page memory through internal navigation until you clear them or reload. Raw input and evidence are never saved to local storage or session storage.",
    id: "Penyimpanan lokal hanya berisi bahasa antarmuka (EN atau ID). Tidak ada akun, riwayat pesan tersimpan, atau basis data. Teks dan hasil tetap berada dalam memori halaman saat berpindah halaman internal, hingga kamu menghapusnya atau memuat ulang. Teks asli dan bukti tidak disimpan ke penyimpanan lokal maupun sesi.",
  },
  "about.trackingTitle": {
    en: "No tracking scripts.",
    id: "Tanpa skrip pelacakan.",
  },
  "about.tracking": {
    en: "No third-party analytics, remote fonts or AI services. Analyzed URLs are never fetched or automatically opened.",
    id: "Tidak ada analitik pihak ketiga, font jarak jauh, atau layanan AI. URL yang dianalisis tidak pernah diambil kontennya atau dibuka otomatis.",
  },
  "about.host": {
    en: "The static host still receives ordinary page and asset requests, including connection metadata such as IP address. Don’t put sensitive text into a page URL. Methodology source links open external sites only when you choose to follow them.",
    id: "Host statis tetap menerima permintaan halaman dan aset biasa, termasuk metadata koneksi seperti alamat IP. Jangan masukkan teks sensitif ke URL halaman. Tautan sumber metodologi hanya membuka situs eksternal saat kamu memilihnya.",
  },
  "about.companion": {
    en: "A companion for the investigation.",
    id: "Teman saat memeriksa petunjuk.",
  },
  "about.sherpaw": {
    en: "Sherpaw, our detective dog, adds encouragement as you explore. His expressions follow the analysis state and concern level, or the selected clue in the curated home preview. The evidence and formal recommendations always guide the analysis. TrustLens remains the product name.",
    id: "Sherpaw, anjing detektif kami, menemanimu menelusuri petunjuk. Ekspresinya mengikuti status dan tingkat perhatian hasil analisis, atau petunjuk yang dipilih pada pratinjau beranda. Bukti dan rekomendasi formal tetap menjadi dasar analisis. Nama produknya tetap TrustLens.",
  },
  "about.boundaries": {
    en: "A reading aid with clear boundaries.",
    id: "Alat bantu membaca dengan batasan yang jelas.",
  },
  "about.fixed": {
    en: "TrustLens applies fixed, inspectable rules and returns reproducible results with exact evidence. It does not generate open-ended answers, authenticate senders, visit links or provide a legal compliance verdict.",
    id: "TrustLens menerapkan aturan tetap yang bisa diperiksa dan menghasilkan hasil yang dapat diulang dengan bukti persis. TrustLens tidak menghasilkan jawaban terbuka, mengautentikasi pengirim, mengunjungi tautan, atau memberi putusan kepatuhan hukum.",
  },
  "about.caution": {
    en: "Rules can miss or misinterpret language. Check requests independently when money, credentials or sensitive information are involved. Avoid actual passwords, active OTPs, banking credentials or unnecessary personal details.",
    id: "Aturan bisa melewatkan atau salah memahami bahasa. Periksa permintaan secara mandiri jika menyangkut uang, kredensial, atau informasi sensitif. Hindari kata sandi asli, OTP aktif, kredensial perbankan, dan rincian pribadi yang tidak diperlukan.",
  },
  "about.read": { en: "Read the methodology", id: "Baca metodologi" },
} as const satisfies Record<string, Record<Locale, string>>;
