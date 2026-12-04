// Each key must have both supported languages. Original input and evidence never
// enter this catalog: localization changes presentation, not the investigation.
export type Locale = "en" | "id";
export const messages = {
  "home.fictional": { en: "Fictional example", id: "Contoh fiktif" },
  "level.zero": {
    en: "No known indicators matched",
    id: "Tidak ada indikator yang dikenali",
  },
  "mascot.zero": {
    en: "Not many clues this time. Stay alert, though!",
    id: "Tidak banyak petunjuk kali ini. Tapi tetap waspada, ya!",
  },
  "finding.reported": {
    en: "Reported or educational context",
    id: "Konteks cerita atau edukasi",
  },
  "finding.reportedExplanation": {
    en: "This pattern appears in locally attributed or educational wording, so it adds no concern points. Context interpretation is limited.",
    id: "Pola ini muncul dalam cerita yang menyebut permintaan pihak lain atau contoh edukasi, sehingga tidak menambah poin kekhawatiran. Penafsiran konteks tetap terbatas.",
  },
  "action.reported": {
    en: "This appears to describe someone else's request or an educational example. Review the pattern in context; if you receive a similar request, verify it independently before acting.",
    id: "Teks ini tampaknya menceritakan permintaan pihak lain atau contoh edukasi. Tinjau polanya sesuai konteks; jika menerima permintaan serupa, periksa secara mandiri sebelum bertindak.",
  },
  "limit.partial": {
    en: "Partial analysis: only recognizable English/Indonesian fragments were inspected. Language is uncertain; surrounding meaning may be missed.",
    id: "Analisis sebagian: hanya bagian bahasa Inggris/Indonesia yang dikenali yang diperiksa. Bahasa belum pasti; makna di sekitarnya bisa terlewat.",
  },
  "nav.skip": { en: "Skip to content", id: "Lewati ke konten" },
  "nav.home": { en: "TrustLens home", id: "Beranda TrustLens" },
  "nav.open": { en: "Open navigation", id: "Buka navigasi" },
  "nav.close": { en: "Close navigation", id: "Tutup navigasi" },
  "nav.main": { en: "Main navigation", id: "Navigasi utama" },
  "nav.scam": { en: "Scam analyzer", id: "Analisis pesan" },
  "nav.privacy": { en: "Privacy analyzer", id: "Analisis privasi" },
  "nav.methodology": { en: "Our methodology", id: "Metodologi kami" },
  "nav.about": { en: "About & privacy", id: "Tentang & privasi" },
  "nav.language": { en: "Interface language", id: "Bahasa antarmuka" },
  "title.home": {
    en: "Understand before you trust.",
    id: "Pahami sebelum percaya.",
  },
  "title.privacy": {
    en: "Privacy policy analyzer",
    id: "Analisis kebijakan privasi",
  },
  "home.understand": { en: "Understand", id: "Pahami" },
  "home.before": { en: "before you", id: "sebelum" },
  "home.trust": { en: "trust.", id: "percaya." },
  "home.description": {
    en: "Look beyond a suspicious message or a privacy policy. See the evidence, understand the concern, choose your next step.",
    id: "Cermati pesan mencurigakan atau kebijakan privasi. Lihat buktinya, pahami hal yang perlu diperhatikan, lalu tentukan langkahmu.",
  },
  "home.check": { en: "Check a message", id: "Periksa pesan" },
  "home.review": {
    en: "Review a privacy policy",
    id: "Tinjau kebijakan privasi",
  },
  "privacy.local": {
    en: "Your text is processed in your browser and is not uploaded for analysis.",
    id: "Teks diproses di browsermu dan tidak diunggah untuk dianalisis.",
  },
  "home.preview": {
    en: "Interactive fictional message preview",
    id: "Pratinjau interaktif pesan fiktif",
  },
  "home.select": {
    en: "Select a phrase to explore its meaning",
    id: "Pilih frasa untuk memahami maknanya",
  },
  "home.curated": {
    en: "Fictional educational example, not a live analysis.",
    id: "Contoh fiktif untuk belajar, bukan analisis langsung.",
  },
  "home.clue": { en: "Sherpaw’s clue", id: "Petunjuk Sherpaw" },
  "home.default.title": {
    en: "Let’s look a little closer.",
    id: "Yuk, kita cermati bersama.",
  },
  "home.default.body": {
    en: "Choose a highlighted phrase to see why it deserves a second look.",
    id: "Pilih frasa yang disorot untuk melihat mengapa perlu diperiksa lagi.",
  },
  "home.suspended.title": {
    en: "Pressure through consequences",
    id: "Tekanan melalui ancaman",
  },
  "home.suspended.body": {
    en: "Threatening account suspension can pressure you into acting before verifying a request.",
    id: "Ancaman pemblokiran akun bisa membuatmu terburu-buru bertindak sebelum memeriksa permintaan.",
  },
  "home.code.title": {
    en: "A request for a secret",
    id: "Permintaan informasi rahasia",
  },
  "home.code.body": {
    en: "Requests to share verification codes may be attempts to gain access to an account.",
    id: "Permintaan kode verifikasi bisa menjadi upaya untuk mengakses akunmu.",
  },
  "home.immediately.title": {
    en: "An artificial deadline",
    id: "Desakan waktu yang dibuat-buat",
  },
  "home.immediately.body": {
    en: "Urgency can discourage independent verification. Pause and check through a channel you know.",
    id: "Desakan waktu bisa menghalangi pemeriksaan mandiri. Berhenti sejenak dan periksa melalui saluran yang kamu kenal.",
  },
  "home.tools": {
    en: "Choose what to investigate.",
    id: "Apa yang ingin kamu periksa?",
  },
  "input.languages": {
    en: "English / Bahasa Indonesia inputs",
    id: "Teks dalam bahasa Inggris / Indonesia",
  },
  "home.message": { en: "A message or offer", id: "Pesan atau penawaran" },
  "home.message.body": {
    en: "Examine pressure, sensitive requests and unusual payment patterns.",
    id: "Cermati tekanan, permintaan informasi sensitif, dan pola pembayaran yang tidak biasa.",
  },
  "home.policy": {
    en: "A policy or agreement",
    id: "Kebijakan atau perjanjian",
  },
  "home.policy.body": {
    en: "Review concerning clauses and what the provided text discloses.",
    id: "Tinjau klausul yang perlu diperhatikan dan informasi yang diungkapkan dalam teks.",
  },
  "home.boundary.title": {
    en: "A reading aid, not a safety verdict.",
    id: "Alat bantu membaca, bukan jaminan keamanan.",
  },
  "home.boundary.body": {
    en: "Transparent rules can miss or misinterpret wording. A low score does not establish safety.",
    id: "Aturan yang terbuka tetap bisa melewatkan atau salah memahami teks. Skor rendah bukan bukti keamanan.",
  },
  "method.how": { en: "How it works", id: "Cara kerja" },
  "analyzer.workspace": {
    en: "Investigation workspace",
    id: "Ruang pemeriksaan",
  },
  "analyzer.message": { en: "Check a message.", id: "Periksa sebuah pesan." },
  "analyzer.policy": {
    en: "Review a privacy policy.",
    id: "Tinjau kebijakan privasi.",
  },
  "analyzer.emptyError": {
    en: "Paste text or load a fictional example first.",
    id: "Tempel teks atau pilih contoh fiktif terlebih dahulu.",
  },
  "analyzer.runError": {
    en: "The analysis could not finish. Please try again.",
    id: "Analisis belum berhasil diselesaikan. Silakan coba lagi.",
  },
  "analyzer.changed": {
    en: "Input changed. The previous analysis is out of date.",
    id: "Teks berubah. Hasil analisis sebelumnya sudah tidak sesuai.",
  },
  "analyzer.completed": {
    en: "Analysis complete. {level}. {score} of 100 indicator points.",
    id: "Analisis selesai. {level}. {score} dari 100 poin indikator.",
  },
  "analyzer.completedNoScore": {
    en: "Analysis finished. No score has been assigned.",
    id: "Analisis selesai. Belum ada skor yang diberikan.",
  },
  "analyzer.editDirty": {
    en: "You’re editing the input. The previous analysis remains available, but no longer describes this version.",
    id: "Kamu sedang mengubah teks. Hasil sebelumnya masih tersedia, tetapi tidak lagi menjelaskan versi ini.",
  },
  "analyzer.editCurrent": {
    en: "Your current analysis is available while you review the input.",
    id: "Hasil analisismu tetap tersedia saat kamu meninjau teks.",
  },
  "analyzer.previous": {
    en: "View previous analysis",
    id: "Lihat analisis sebelumnya",
  },
  "analyzer.return": { en: "Return to analysis", id: "Kembali ke analisis" },
  "analyzer.context": {
    en: "More context needed",
    id: "Informasi belum mencukupi",
  },
  "analyzer.noScore": {
    en: "No score has been assigned.",
    id: "Belum ada skor yang diberikan.",
  },
  "analyzer.instructions.scam": {
    en: "Paste a message or try a fictional example. We’ll connect concerning wording to clear explanations and practical next steps.",
    id: "Tempel pesan atau coba contoh fiktif. Kami akan menghubungkan teks yang perlu diperhatikan dengan penjelasan dan langkah yang bisa kamu ambil.",
  },
  "analyzer.instructions.privacy": {
    en: "Paste a policy or excerpt. We’ll separate concerning clauses from informational disclosures, without treating missing topics as risk points.",
    id: "Tempel kebijakan atau kutipannya. Kami akan membedakan klausul yang perlu diperhatikan dan pengungkapan informasi. Topik yang tidak ditemukan tidak menambah poin.",
  },
  "input.message": { en: "Your message", id: "Pesanmu" },
  "input.policy": { en: "Policy text", id: "Teks kebijakan" },
  "input.load": { en: "Load a fictional example", id: "Muat contoh fiktif" },
  "input.try": { en: "Try a fictional example", id: "Coba contoh fiktif" },
  "input.fiction": {
    en: "Fictional demo text. No real organization or person.",
    id: "Teks demo fiktif. Tidak merujuk organisasi atau orang sungguhan.",
  },
  "input.provided": { en: "Provided text", id: "Teks yang diberikan" },
  "input.full": { en: "Full policy", id: "Kebijakan lengkap" },
  "input.excerpt": { en: "Partial excerpt", id: "Kutipan sebagian" },
  "input.messageLabel": {
    en: "Message to analyze",
    id: "Pesan untuk dianalisis",
  },
  "input.policyLabel": {
    en: "Policy to analyze",
    id: "Kebijakan untuk dianalisis",
  },
  "input.messagePlaceholder": {
    en: "Paste an SMS, WhatsApp message, email or offer…",
    id: "Tempel SMS, pesan WhatsApp, email, atau penawaran…",
  },
  "input.policyPlaceholder": {
    en: "Paste a privacy policy, terms of service or a specific clause…",
    id: "Tempel kebijakan privasi, syarat layanan, atau klausul tertentu…",
  },
  "input.clear": { en: "Clear text", id: "Hapus teks" },
  "input.count": {
    en: "{count} / {max} characters",
    id: "{count} / {max} karakter",
  },
  "input.pending": {
    en: "Analyzing in your browser…",
    id: "Menganalisis di browsermu…",
  },
  "input.analyzeMessage": { en: "Analyze message", id: "Analisis pesan" },
  "input.analyzePolicy": { en: "Analyze policy", id: "Analisis kebijakan" },
  "input.secrets": {
    en: "Avoid actual passwords, active OTPs or financial credentials.",
    id: "Hindari kata sandi asli, OTP aktif, atau kredensial keuangan.",
  },
  "overview.previous": {
    en: "Previous analysis · out of date",
    id: "Analisis sebelumnya · sudah tidak sesuai",
  },
  "overview.edit": { en: "Edit input", id: "Ubah teks" },
  "overview.fresh": { en: "Start fresh", id: "Mulai lagi" },
  "overview.stale": {
    en: "Input or scope changed. This score and its evidence describe the previous version.",
    id: "Teks atau cakupan berubah. Skor dan bukti ini menjelaskan versi sebelumnya.",
  },
  "overview.reanalyze": {
    en: "Analyze edited text",
    id: "Analisis teks yang diubah",
  },
  "score.scam": { en: "Risk indicator score", id: "Skor indikator risiko" },
  "score.privacy": { en: "Concern score", id: "Skor tingkat kekhawatiran" },
  "score.points": {
    en: "Indicator points, not a probability.",
    id: "Poin indikator, bukan probabilitas.",
  },
  "overview.count": {
    en: "{weighted} weighted findings · {total} observations",
    id: "{weighted} temuan berbobot · {total} pengamatan",
  },
  "language.en": { en: "English", id: "Bahasa Inggris" },
  "language.id": { en: "Indonesian", id: "Bahasa Indonesia" },
  "language.mixed": {
    en: "English + Indonesian",
    id: "Bahasa Inggris + Indonesia",
  },
  "language.unknown": { en: "Not identified", id: "Belum dikenali" },
  "overview.first": {
    en: "Recommended first step",
    id: "Langkah awal yang disarankan",
  },
  "tab.evidence": { en: "Evidence", id: "Bukti" },
  "tab.score": { en: "Score breakdown", id: "Rincian skor" },
  "tab.actions": { en: "Recommended actions", id: "Langkah yang disarankan" },
  "tab.coverage": { en: "Disclosure coverage", id: "Cakupan pengungkapan" },
  "source.title": { en: "Original text", id: "Teks asli" },
  "source.hide": { en: "Hide text", id: "Sembunyikan teks" },
  "source.show": { en: "Show text", id: "Tampilkan teks" },
  "source.return": { en: "Return to finding", id: "Kembali ke temuan" },
  "source.previous": {
    en: "Previous analyzed version",
    id: "Versi sebelumnya yang dianalisis",
  },
  "source.count": { en: "{count} characters", id: "{count} karakter" },
  "source.hint": {
    en: "Select a highlight to explore its findings. Links remain plain text.",
    id: "Pilih sorotan untuk menelusuri temuannya. Tautan ditampilkan sebagai teks biasa.",
  },
  "source.concern": {
    en: "Concern wording",
    id: "Teks yang perlu diperhatikan",
  },
  "source.info": { en: "Informational wording", id: "Teks informatif" },
  "source.original": {
    en: "Original analyzed text",
    id: "Teks asli yang dianalisis",
  },
  "source.explore": {
    en: "Explore evidence: {text}. {count} related findings.",
    id: "Telusuri bukti: {text}. {count} temuan terkait.",
  },
  "results.details": { en: "Investigation details", id: "Rincian pemeriksaan" },
  "results.sections": {
    en: "Investigation sections",
    id: "Bagian pemeriksaan",
  },
  "results.findings": { en: "Findings", id: "Temuan" },
  "results.hint": {
    en: "Higher-priority concerns first. Select a finding to see why it matters.",
    id: "Temuan dengan prioritas lebih tinggi ditampilkan lebih dulu. Pilih temuan untuk memahami alasannya.",
  },
  "filter.category": {
    en: "Filter by category",
    id: "Saring menurut kategori",
  },
  "filter.severity": {
    en: "Filter by severity",
    id: "Saring menurut tingkat perhatian",
  },
  "filter.allCategories": { en: "All categories", id: "Semua kategori" },
  "filter.allSeverities": { en: "All severities", id: "Semua tingkat" },
  "severity.high": { en: "High", id: "Tinggi" },
  "severity.medium": { en: "Medium", id: "Sedang" },
  "severity.low": { en: "Low", id: "Rendah" },
  "severity.info": { en: "Informational", id: "Informatif" },
  "selection.shared": {
    en: "{count} findings share this evidence",
    id: "{count} temuan menggunakan bukti ini",
  },
  "selection.selected": { en: "Selected evidence", id: "Bukti terpilih" },
  "selection.clear": {
    en: "Clear evidence selection",
    id: "Hapus pilihan bukti",
  },
  "filter.count": {
    en: "Showing {count} of {total} observations",
    id: "Menampilkan {count} dari {total} pengamatan",
  },
  "filter.empty": {
    en: "No observations match these filters.",
    id: "Tidak ada pengamatan yang sesuai dengan filter ini.",
  },
  "filter.retry": {
    en: "Try another filter or clear both to see all observations.",
    id: "Coba filter lain atau hapus keduanya untuk melihat semua pengamatan.",
  },
  "filter.clear": { en: "Clear filters", id: "Hapus filter" },
  "results.empty": {
    en: "No indicators matched these rules.",
    id: "Tidak ada indikator yang cocok dengan aturan ini.",
  },
  "results.emptyHint": {
    en: "This does not establish safety. Use context and independent verification before acting.",
    id: "Ini bukan bukti keamanan. Pertimbangkan konteks dan periksa secara mandiri sebelum bertindak.",
  },
  "results.group": { en: "Analysis findings", id: "Temuan analisis" },
  "finding.protective": {
    en: "Protective statement",
    id: "Teks tentang perlindungan",
  },
  "finding.disclosed": {
    en: "Disclosed practice",
    id: "Praktik yang diungkapkan",
  },
  "finding.high": { en: "High concern", id: "Perhatian tinggi" },
  "finding.medium": { en: "Medium concern", id: "Perhatian sedang" },
  "finding.low": { en: "Low concern", id: "Perhatian rendah" },
  "finding.info": { en: "Informational", id: "Informatif" },
  "finding.points": { en: "+{count} pts", id: "+{count} poin" },
  "finding.action": { en: "What you can do", id: "Yang bisa kamu lakukan" },
  "finding.view": { en: "View in original text", id: "Lihat di teks asli" },
  "finding.details": { en: "Rule details", id: "Rincian aturan" },
  "finding.rule": { en: "Rule", id: "Aturan" },
  "finding.base": { en: "Base weight", id: "Bobot awal" },
  "finding.applied": { en: "Applied weight", id: "Bobot diterapkan" },
  "finding.cap": {
    en: "(category cap applied)",
    id: "(batas kategori diterapkan)",
  },
  "finding.contribution": {
    en: "Category contribution",
    id: "Kontribusi kategori",
  },
  "finding.offsets": {
    en: "Original character offsets",
    id: "Posisi karakter asli",
  },
  "finding.exclusive": {
    en: "(end exclusive)",
    id: "(posisi akhir tidak termasuk)",
  },
  "breakdown.title": {
    en: "How the points add up",
    id: "Cara poin dijumlahkan",
  },
  "breakdown.description": {
    en: "Each bar shows applied points relative to that category’s cap. Repeated wording does not multiply a rule’s weight.",
    id: "Setiap batang menunjukkan poin yang diterapkan terhadap batas kategorinya. Teks berulang tidak menggandakan bobot aturan.",
  },
  "breakdown.cap": { en: "/ {cap} cap", id: "/ batas {cap}" },
  "breakdown.bar": {
    en: "{category}: {score} of {cap} category points",
    id: "{category}: {score} dari {cap} poin kategori",
  },
  "breakdown.raw": {
    en: "{count} matched points before this category’s cap.",
    id: "{count} poin cocok sebelum batas kategori diterapkan.",
  },
  "breakdown.empty": {
    en: "No weighted categories matched the provided text.",
    id: "Tidak ada kategori berbobot yang cocok dengan teks yang diberikan.",
  },
  "breakdown.combined": {
    en: "Why combined signals add points",
    id: "Mengapa gabungan indikator menambah poin",
  },
  "breakdown.combinedBody": {
    en: "Nearby indicators can reinforce one another. These contributions share the combined-signals cap and are included once in the total.",
    id: "Indikator yang berdekatan bisa saling memperkuat. Kontribusinya memakai satu batas kategori gabungan dan hanya dihitung sekali dalam total.",
  },
  "math.raw": {
    en: "Rule weights before category caps",
    id: "Bobot aturan sebelum batas kategori",
  },
  "math.categoryReduction": {
    en: "Category cap reduction",
    id: "Pengurangan karena batas kategori",
  },
  "math.total": {
    en: "Total before overall cap",
    id: "Total sebelum batas keseluruhan",
  },
  "math.max": { en: "Maximum overall score", id: "Skor keseluruhan maksimum" },
  "math.overallReduction": {
    en: "Overall cap reduction",
    id: "Pengurangan karena batas keseluruhan",
  },
  "math.final.scam": {
    en: "Final risk indicator score",
    id: "Skor akhir indikator risiko",
  },
  "math.final.privacy": {
    en: "Final concern score",
    id: "Skor akhir tingkat kekhawatiran",
  },
  "math.formula": {
    en: "Final score = min(100, total before overall cap)",
    id: "Skor akhir = min(100, total sebelum batas keseluruhan)",
  },
  "breakdown.prototype": {
    en: "These are prototype heuristic weights. Informational and protective observations carry no points and never cancel a concern.",
    id: "Bobot ini merupakan heuristik prototipe. Pengamatan informatif dan teks perlindungan tidak memiliki poin dan tidak mengurangi poin kekhawatiran.",
  },
  "breakdown.review": {
    en: "Review all rules and caps",
    id: "Tinjau semua aturan dan batas",
  },
  "actions.title": { en: "What you can do next", id: "Langkah selanjutnya" },
  "actions.description": {
    en: "Guidance from this analysis, ordered by priority. Keep the final decision in your hands.",
    id: "Saran dari analisis ini disusun menurut prioritas. Keputusan akhir tetap di tanganmu.",
  },
  "coverage.title": {
    en: "What the provided text discloses",
    id: "Informasi yang diungkapkan dalam teks",
  },
  "coverage.excerpt": {
    en: "This is a partial excerpt. Topics not detected here may appear elsewhere in the full policy. Missing topics add no concern points.",
    id: "Ini adalah kutipan sebagian. Topik yang tidak ditemukan mungkin ada di bagian lain kebijakan lengkap. Topik yang tidak ditemukan tidak menambah poin kekhawatiran.",
  },
  "coverage.full": {
    en: "A detected topic means related wording exists, not that the disclosure is complete or legally sufficient. Missing topics add no concern points.",
    id: "Topik terdeteksi berarti ada teks terkait, bukan berarti pengungkapannya lengkap atau memadai secara hukum. Topik yang tidak ditemukan tidak menambah poin kekhawatiran.",
  },
  "coverage.summary": {
    en: "{count} of {total} topics have related wording detected; review the remaining statuses below.",
    id: "Teks terkait ditemukan untuk {count} dari {total} topik. Tinjau status lainnya di bawah.",
  },
  "coverage.detected": { en: "Detected", id: "Terdeteksi" },
  "coverage.unclear": {
    en: "Unclear / needs review",
    id: "Belum jelas / perlu ditinjau",
  },
  "coverage.not-detected": {
    en: "Not detected in provided text",
    id: "Tidak terdeteksi dalam teks yang diberikan",
  },
  "coverage.characters": {
    en: "Characters {start}–{end}",
    id: "Karakter {start}–{end}",
  },
  "limitations.title": { en: "Analysis limitations", id: "Batasan analisis" },
  "limitations.read": {
    en: "Read the full methodology",
    id: "Baca metodologi lengkap",
  },
  "level.context": {
    en: "Insufficient information",
    id: "Informasi belum mencukupi",
  },
  "level.few": {
    en: "Few indicators detected",
    id: "Sedikit indikator terdeteksi",
  },
  "level.some": {
    en: "Some concerns",
    id: "Ada beberapa hal yang perlu diperhatikan",
  },
  "level.elevated": { en: "Elevated concern", id: "Indikasi risiko meningkat" },
  "level.high": { en: "High concern", id: "Indikasi risiko tinggi" },
  "summary.empty": {
    en: "Paste some text or choose an example to begin.",
    id: "Tempel teks atau pilih contoh untuk memulai.",
  },
  "summary.too-long": {
    en: "Use up to 100,000 characters. Split longer documents into excerpts.",
    id: "Gunakan maksimal 100.000 karakter. Bagi dokumen yang lebih panjang menjadi beberapa kutipan.",
  },
  "summary.too-short": {
    en: "There is too little context. Include a complete message or a few policy sentences (at least 20 characters and four words).",
    id: "Informasinya masih terlalu sedikit. Sertakan pesan lengkap atau beberapa kalimat kebijakan, minimal 20 karakter dan empat kata.",
  },
  "summary.unsupported": {
    en: "English or Indonesian context was not recognized reliably. The current rules support those languages; add more context or use a bundled example.",
    id: "Konteks bahasa Inggris atau Indonesia belum dapat dikenali dengan baik. Aturan saat ini mendukung kedua bahasa tersebut. Tambahkan informasi atau gunakan contoh yang tersedia.",
  },
  "summary.insufficient": {
    en: "This text does not provide recognizable privacy-policy context. Paste a clause describing how personal information is handled.",
    id: "Konteks kebijakan privasi belum dikenali dalam teks ini. Tempel klausul yang menjelaskan cara informasi pribadi ditangani.",
  },
  "summary.zero": {
    en: "No weighted concerns matched the available rules. This does not establish safety; context and independent verification still matter.",
    id: "Tidak ada temuan berbobot yang cocok dengan aturan yang tersedia. Ini bukan bukti keamanan. Konteks dan pemeriksaan mandiri tetap diperlukan.",
  },
  "summary.scam": {
    en: "The message contains patterns worth checking before you respond, share information or send money.",
    id: "Pesan ini memuat pola yang perlu diperiksa sebelum kamu membalas, membagikan informasi, atau mengirim uang.",
  },
  "summary.privacy": {
    en: "The text contains clauses worth a closer read. Consider the purpose, safeguards and choices available to you.",
    id: "Teks ini memuat klausul yang perlu dicermati. Pertimbangkan tujuan, perlindungan, dan pilihan yang tersedia untukmu.",
  },
  "limit.rules": {
    en: "This is a rule-based reading aid. It can miss deceptive language and flag legitimate messages.",
    id: "Ini adalah alat bantu membaca berbasis aturan. Bahasa menipu bisa terlewat dan pesan sah bisa ikut ditandai.",
  },
  "limit.score": {
    en: "A low score never establishes safety; a high score does not confirm fraud or unlawful practices. Scores measure matched indicators, not probabilities or legal compliance.",
    id: "Skor rendah bukan bukti keamanan. Skor tinggi tidak memastikan penipuan atau praktik melanggar hukum. Skor mengukur indikator yang cocok, bukan probabilitas atau kepatuhan hukum.",
  },
  "limit.scam": {
    en: "Sender identity and link destinations are not verified. Links are never visited.",
    id: "Identitas pengirim dan tujuan tautan tidak diverifikasi. Tautan tidak pernah dikunjungi.",
  },
  "limit.privacy": {
    en: "Policy wording does not verify actual practices. This is not legal advice.",
    id: "Teks kebijakan tidak membuktikan praktik sebenarnya. Ini bukan nasihat hukum.",
  },
  "limit.excerpt": {
    en: "Excerpt mode: absent categories may be covered elsewhere. They do not add to the score.",
    id: "Mode kutipan: kategori yang tidak ditemukan mungkin dibahas di bagian lain. Ketiadaannya tidak menambah skor.",
  },
  "limit.full": {
    en: "Disclosure coverage is a wording check, separate from the concern score; missing topics add no points.",
    id: "Cakupan pengungkapan memeriksa teks dan terpisah dari skor kekhawatiran. Topik yang tidak ditemukan tidak menambah poin.",
  },
  "action.review.scam": {
    en: "If the message is unexpected, confirm it through an official channel before acting. Few detected indicators do not establish safety.",
    id: "Jika pesan datang tanpa diduga, konfirmasikan melalui saluran resmi sebelum bertindak. Sedikit indikator bukan bukti keamanan.",
  },
  "action.review.privacy": {
    en: "Review the complete policy and available privacy settings. Few matched concerns do not establish good practices.",
    id: "Tinjau kebijakan lengkap dan pengaturan privasi yang tersedia. Sedikit temuan tidak membuktikan praktik yang baik.",
  },
  "action.coverage.excerpt": {
    en: "Read the full policy for sections absent from this excerpt before drawing conclusions.",
    id: "Baca kebijakan lengkap untuk menemukan bagian yang tidak ada dalam kutipan ini sebelum menyimpulkan.",
  },
  "action.coverage.full": {
    en: "Review sections marked not detected or unclear; ask the provider about anything important to you.",
    id: "Tinjau bagian yang ditandai tidak terdeteksi atau belum jelas. Tanyakan hal yang penting bagimu kepada penyedia layanan.",
  },
  "mascot.empty": {
    en: "Wake me up when there's a mystery!",
    id: "Bangunin aku kalau ada misteri, ya!",
  },
  "mascot.ready": {
    en: "Ooh, we've got a case!",
    id: "Wah, ada kasus baru nih!",
  },
  "mascot.pending": {
    en: "Let's look for clues...",
    id: "Yuk, kita cari petunjuknya...",
  },
  "mascot.insufficient": {
    en: "Hmm... I might need a little more context.",
    id: "Hmm... sepertinya aku butuh lebih banyak informasi.",
  },
  "mascot.few": {
    en: "Not many clues this time. Stay alert, though!",
    id: "Tidak banyak petunjuk kali ini. Tapi tetap waspada, ya!",
  },
  "mascot.some": {
    en: "Something feels a little off...",
    id: "Hmm... ada yang sedikit janggal.",
  },
  "mascot.elevated": {
    en: "Hmm, these clues deserve a closer look.",
    id: "Petunjuk ini perlu kita periksa lebih lanjut.",
  },
  "mascot.high": {
    en: "Wait! Let's double-check before you act.",
    id: "Tunggu! Kita periksa lagi sebelum bertindak.",
  },
  "mascot.stale": {
    en: "New clues! Let's take another look.",
    id: "Ada petunjuk baru! Yuk, kita periksa lagi.",
  },
  "mascot.reset": {
    en: "Ready for our next case?",
    id: "Siap menyelidiki kasus berikutnya?",
  },
  "example.bank": {
    en: "Bank verification request",
    id: "Permintaan verifikasi bank",
  },
  "example.job": { en: "Job offer", id: "Tawaran pekerjaan" },
  "example.prize": { en: "Unexpected prize", id: "Hadiah tak terduga" },
  "example.marketplace": {
    en: "Marketplace payment",
    id: "Pembayaran lokapasar",
  },
  "example.reminder": {
    en: "Ordinary payment reminder",
    id: "Pengingat pembayaran biasa",
  },
  "example.otp-warning": {
    en: "Protective security warning",
    id: "Peringatan untuk menjaga keamanan",
  },
  "example.advertising": {
    en: "Advertising & broad sharing",
    id: "Iklan & pembagian data yang luas",
  },
  "example.transparent": {
    en: "Clear retention & choices",
    id: "Masa penyimpanan & pilihan yang jelas",
  },
  "example.retention": {
    en: "Unclear retention",
    id: "Masa penyimpanan belum jelas",
  },
  "example.no-sale": {
    en: "Explicit no-sale statement",
    id: "Pernyataan tidak menjual data",
  },
  "example.excerpt": {
    en: "A single policy excerpt",
    id: "Satu kutipan kebijakan",
  },
  "example.id-policy": {
    en: "Indonesian privacy policy",
    id: "Kebijakan privasi berbahasa Indonesia",
  },
  "notFound.label": {
    en: "Page not found · 404",
    id: "Halaman tidak ditemukan · 404",
  },
  "notFound.title": {
    en: "A little off the path.",
    id: "Sepertinya salah jalan.",
  },
  "notFound.body": {
    en: "That page isn’t here. You can start a new analysis from home.",
    id: "Halaman itu tidak tersedia. Kamu bisa memulai analisis baru dari beranda.",
  },
  "notFound.home": { en: "Return home", id: "Kembali ke beranda" },
} as const satisfies Record<string, Record<Locale, string>>;
export type MessageKey = keyof typeof messages;
