export const RULE_IDS = [
  "S01",
  "S02",
  "S03",
  "S04",
  "S05",
  "S06",
  "S07",
  "S08",
  "S09",
  "S10",
  "S11",
  "S12",
  "P01",
  "P02",
  "P03",
  "P04",
  "P05",
  "P06",
  "P07",
  "P08",
  "P09",
  "P10",
  "P11",
  "P12",
  "P13",
  "P14",
  "P15",
  "P16",
  "P17",
  "P18",
  "U01",
  "U02",
  "U03",
  "U04",
  "C01",
  "C02",
  "C03",
  "C04",
] as const;
export type RuleId = (typeof RULE_IDS)[number];
type RuleCopy = { title: string; explanation: string; action: string };
const verify =
  "Periksa pesan melalui nomor telepon atau aplikasi yang sudah kamu ketahui resmi. Hindari kontak yang diberikan dalam pesan.";
const credentials =
  "Jangan kirim kata sandi, PIN, atau kode verifikasi. Jika sudah terlanjur membagikannya, amankan akun melalui layanan resmi.";
const payment =
  "Tunda pembayaran. Pastikan penerima dan alasannya secara mandiri sebelum mengirim uang.";
const link =
  "Buka layanan melalui aplikasi resmi atau alamat yang kamu kenal, alih-alih tautan dalam pesan.";
const sharing =
  "Periksa siapa yang menerima datamu dan apakah pembagian data untuk iklan bisa dinonaktifkan.";
const retention =
  "Cari masa penyimpanan yang jelas atau kriteria penghapusan. Tanyakan kepada penyedia layanan jika masih belum jelas.";
const compound =
  "Indikator yang berdekatan ini saling memperkuat. Bobot heuristik tambahan ini adalah pilihan desain prototipe, bukan probabilitas penipuan.";
export const idRules = {
  S01: {
    title: "Desakan untuk segera bertindak",
    explanation:
      "Tenggat singkat bisa mengurangi waktu untuk memeriksa permintaan. Desakan saja tidak memastikan penipuan.",
    action: verify,
  },
  S02: {
    title: "Ancaman atau tekanan terkait akun dan pengiriman",
    explanation:
      "Konsekuensi bisa menekan penerima untuk bertindak. Klaim masalah atau perubahan akun memerlukan URL dan konteks verifikasi/tautan; pengembalian paket memerlukan permintaan pembaruan alamat dan URL. Pemberitahuan sah bisa terlihat serupa. Identitas pengirim tidak diverifikasi.",
    action: verify,
  },
  S03: {
    title: "Permintaan informasi rahasia atau kode verifikasi",
    explanation:
      "Permintaan informasi rahasia bisa membahayakan akun. Kode dapat mengizinkan masuk ke akun atau melakukan pembayaran.",
    action: credentials,
  },
  S04: {
    title: "Permintaan identitas atau rincian bank",
    explanation:
      "Identitas dan rincian keuangan perlu dijaga, terutama jika diminta melalui pesan yang datang tanpa diduga.",
    action: verify,
  },
  S05: {
    title: "Biaya di muka untuk memperoleh manfaat",
    explanation:
      "Membayar sebelum menerima pekerjaan, hadiah, atau manfaat yang dijanjikan adalah pola yang perlu diperiksa secara mandiri.",
    action: payment,
  },
  S06: {
    title: "Jaminan keuntungan atau hadiah tak terduga",
    explanation:
      "Hadiah tak terduga dan jaminan keuntungan sering dipakai untuk menarik perhatian. Periksa penawaran sebelum membalas.",
    action: verify,
  },
  S07: {
    title: "Pembayaran di luar perlindungan biasa",
    explanation:
      "Metode pembayaran tidak biasa atau transaksi di luar lokapasar bisa mengurangi perlindungan jika terjadi masalah.",
    action: payment,
  },
  S08: {
    title: "Mengaku sebagai pihak resmi atau orang yang dikenal",
    explanation:
      "Klaim pihak resmi atau peran dukungan muncul dekat permintaan, atau pengakuan sebagai orang yang dikenal disertai perubahan nomor/perangkat dan permintaan uang. Sebutan dukungan saja memerlukan konteks keamanan/tautan verifikasi atau tindakan sensitif. Gabungan ini perlu diperiksa mandiri; teks tidak membuktikan identitas atau penyamaran.",
    action: verify,
  },
  S09: {
    title: "Permintaan untuk membuka tautan",
    explanation:
      "Arahan membuka tautan, atau permintaan verifikasi akun di dekat URL yang diberikan, bisa mengalihkan langkah berikutnya. Email verifikasi biasa juga bisa cocok dengan indikator berbobot rendah ini. Tujuannya belum dikunjungi atau diverifikasi. Utamakan saluran yang sudah kamu kenal.",
    action: link,
  },
  S10: {
    title: "Menghalangi pemeriksaan mandiri",
    explanation:
      "Isolasi bisa menghalangi seseorang meminta pendapat kedua atau memeriksa identitas pengirim.",
    action:
      "Minta pendapat kedua dari orang yang kamu percaya dan periksa melalui saluran lain secara mandiri.",
  },
  S11: {
    title: "Permintaan memasang perangkat lunak atau memberi akses jarak jauh",
    explanation:
      "Pemasangan perangkat lunak dan akses perangkat bisa membuka lebih banyak informasi daripada yang terlihat dalam pesan awal.",
    action:
      "Jangan pasang berkas yang diberikan atau izinkan akses perangkat. Periksa permintaan bantuan melalui layanan resmi.",
  },
  P01: {
    title: "Pengumpulan data atau akses layanan diungkapkan",
    explanation:
      "Teks menjelaskan pengumpulan data atau akses layanan seperti izin kamera. Ini bisa merupakan operasi biasa; tinjau tujuan dan pilihan pengguna. Pengamatan ini tidak menambah poin kekhawatiran serta tidak membuktikan bahaya atau pelanggaran hukum.",
    action:
      "Bandingkan data yang dikumpulkan dengan fungsi layanan yang kamu butuhkan.",
  },
  P02: {
    title: "Pengumpulan lokasi presisi atau data sensitif",
    explanation:
      "Data sensitif atau lokasi presisi bisa mengungkap detail pribadi. Kelayakannya bergantung pada tujuan dan perlindungan yang diterapkan.",
    action:
      "Tinjau alasan data sensitif diperlukan dan apakah kamu bisa menolak atau membatasi pengumpulannya.",
  },
  P03: {
    title: "Pembagian data dengan mitra iklan",
    explanation:
      "Penerima data untuk iklan mungkin menggunakan informasi di luar layanan yang ingin kamu gunakan. Dampaknya bergantung pada data dan kontrol yang tersedia.",
    action: sharing,
  },
  P04: {
    title: "Penjualan informasi pribadi",
    explanation:
      "Teks mengizinkan penjualan informasi pribadi. Tinjau cakupannya dan prosedur untuk menolak jika tersedia.",
    action: sharing,
  },
  P05: {
    title: "Pembagian data dengan pihak ketiga atau afiliasi diungkapkan",
    explanation:
      "Pembagian data dijelaskan. Penyedia layanan bisa menjalankan fungsi operasional biasa. Temuan ini tidak memberi penilaian hukum atau keamanan.",
    action: sharing,
  },
  P06: {
    title: "Profil perilaku atau pelacakan lintas layanan",
    explanation:
      "Penggabungan aktivitas dari waktu ke waktu atau lintas layanan bisa membentuk profil minat dan perilaku yang rinci.",
    action:
      "Tinjau pengaturan personalisasi dan kontrol pelacakan lintas layanan.",
  },
  P07: {
    title: "Penyimpanan tanpa batas waktu yang jelas",
    explanation:
      "Klausul ini tidak memberikan batas waktu yang konkret. Bagian lain mungkin menjelaskan kriteria atau kewajiban penyimpanan menurut hukum.",
    action: retention,
  },
  P08: {
    title: "Masa penyimpanan yang konkret disebutkan",
    explanation:
      "Terdapat jangka waktu. Periksa kapan dimulai, data yang dicakup, dan pengecualiannya. Teks tidak membuktikan praktik sebenarnya.",
    action: retention,
  },
  P09: {
    title: "Kontrol pengguna dijelaskan",
    explanation:
      "Teks menawarkan cara mengendalikan data. Periksa prosedur dan batasannya. Mesin tidak dapat memastikan bahwa kontrol tersebut berfungsi.",
    action:
      "Cari pengaturan atau kontak untuk mengakses, memperbaiki, menghapus data, dan menarik persetujuan.",
  },
  P10: {
    title: "Kontrol atas data dibatasi secara eksplisit",
    explanation:
      "Teks membatasi suatu kontrol atas data. Konteks dan pengecualian penting, jadi baca ketentuan di sekitarnya.",
    action:
      "Tanyakan kontrol yang tersedia kepada penyedia layanan, termasuk pengecualian atau pengaturan alternatif.",
  },
  P11: {
    title: "Perubahan tanpa pemberitahuan yang memadai",
    explanation:
      "Perubahan bisa berlaku tanpa kesempatan yang cukup untuk meninjau penggunaan data yang baru.",
    action:
      "Periksa cara perubahan kebijakan diberitahukan dan kapan ketentuan baru berlaku.",
  },
  P12: {
    title: "Hak luas atas konten yang dikirimkan",
    explanation:
      "Hak konten yang luas atau berlaku lama bisa melampaui kebutuhan penyediaan layanan. Baca konten dan penggunaan yang dicakup lisensi.",
    action:
      "Tinjau cakupan lisensi dan apakah menghapus konten mengakhiri hak penggunaan penyedia layanan.",
  },
  P13: {
    title: "Konten atau data digunakan untuk melatih model",
    explanation:
      "Pelatihan model bisa menjadi penggunaan sekunder konten. Hal yang perlu diperhatikan bergantung pada materi, persetujuan, dan pengecualian yang tersedia.",
    action:
      "Periksa apakah pelatihan model bersifat opsional dan apakah konten pribadi bisa dikecualikan.",
  },
  P14: {
    title: "Transfer internasional diungkapkan",
    explanation:
      "Transfer internasional disebutkan. Transfer bisa merupakan kegiatan biasa. Tinjau negara tujuan dan perlindungannya.",
    action:
      "Cari negara tujuan transfer, perlindungan, dan cara mengajukan pertanyaan.",
  },
  P15: {
    title: "Tujuan luas atau tidak spesifik",
    explanation:
      "Tujuan yang terlalu luas membuat penggunaan informasi lebih sulit diperkirakan.",
    action:
      "Tanyakan tujuan spesifik penggunaan datamu dan apakah penggunaan sekunder bersifat opsional.",
  },
  P16: {
    title: "Pernyataan tidak menjual data ditemukan",
    explanation:
      "Pernyataan ini menyebutkan bahwa data tidak dijual. Ini tidak meniadakan bentuk pembagian lain atau membuktikan praktik sebenarnya.",
    action: sharing,
  },
  S12: {
    title: "Proyeksi keuangan jangka pendek disebutkan",
    explanation:
      "Teks memproyeksikan pertumbuhan uang dalam waktu singkat. Angka, mata uang, pemisah angka dan imbal hasil tidak divalidasi atau dihitung. Pengamatan informasional ini tidak menambah poin; periksa asumsi dan tawarannya secara mandiri.",
    action:
      "Periksa jumlah, mata uang, jangka waktu dan asumsi. Jangan anggap proyeksi sebagai hasil yang dijamin.",
  },
  P17: {
    title: "Batas tujuan, persetujuan atau pemrosesan lokal disebutkan",
    explanation:
      "Klausul menyebut batas tujuan, pemrosesan lokal atau pilihan pengguna. Ini hanya menggambarkan teks; bukan verifikasi penerapan dan tidak meniadakan klausul lain yang perlu dicermati.",
    action:
      "Periksa cakupan batasan, cara persetujuan diperoleh dan pengecualiannya.",
  },
  P18: {
    title: "Pemberitahuan perubahan kebijakan dijelaskan",
    explanation:
      "Proses pemberitahuan disebutkan. Periksa waktu dan salurannya; pernyataan ini tidak memastikan efektivitas atau kecukupan hukumnya.",
    action:
      "Periksa cara perubahan kebijakan diberitahukan dan kapan ketentuan baru berlaku.",
  },
  U01: {
    title: "Tautan pendek menyembunyikan tujuan",
    explanation:
      "Nama host yang terlihat adalah layanan pemendek tautan yang dikenal atau pemendek fiktif untuk demo. Tujuan tautan tidak ditelusuri.",
    action: link,
  },
  U02: {
    title: "Tautan menggunakan alamat numerik",
    explanation:
      "Tautan beralamat IP memberikan lebih sedikit petunjuk identitas yang mudah dikenali. Alamat numerik juga bisa digunakan secara sah.",
    action: link,
  },
  U03: {
    title: "Nama host internasional perlu diperiksa dengan cermat",
    explanation:
      "Punycode bisa mewakili nama internasional biasa atau karakter yang menyerupai karakter lain. Mesin tidak dapat membedakan maksudnya.",
    action: link,
  },
  U04: {
    title: "Struktur tautan tidak biasa",
    explanation:
      "Informasi pengguna yang tertanam, susunan subdomain bertingkat, atau URL panjang bisa menyulitkan pemeriksaan host. Dua subdomain berurutan yang tampak acak juga diperhatikan jika dekat dengan klaim masalah keamanan dan permintaan verifikasi. Platform hosting dan angka pada nama host saja bukan bukti bahaya. Tujuan tidak diperiksa.",
    action: link,
  },
  C01: {
    title: "Desakan waktu disertai permintaan rahasia",
    explanation: compound,
    action: verify,
  },
  C02: {
    title: "Konsekuensi disertai permintaan membuka tautan",
    explanation: compound,
    action: verify,
  },
  C03: {
    title: "Tawaran pekerjaan disertai biaya di muka",
    explanation: compound,
    action: verify,
  },
  C04: {
    title: "Klaim pihak resmi disertai permintaan rahasia",
    explanation: compound,
    action: verify,
  },
} satisfies Record<RuleId, RuleCopy>;

export const categoryNames = {
  urgency: "Desakan & tekanan",
  threat: "Ancaman & intimidasi",
  credentials: "Informasi sensitif",
  financial: "Manipulasi keuangan",
  impersonation: "Indikasi penyamaran",
  links: "Perilaku tautan",
  secrecy: "Kerahasiaan & isolasi",
  installation: "Akses & pemasangan",
  collection: "Pengumpulan data",
  sharing: "Pembagian data",
  tracking: "Pelacakan & profil",
  retention: "Penyimpanan data",
  control: "Kontrol pengguna",
  changes: "Perubahan kebijakan",
  usage: "Penggunaan konten & data",
  transfers: "Transfer internasional",
  purpose: "Tujuan pemrosesan",
  compound: "Gabungan indikator",
} as const;
export const coverageNames = {
  collection: "Data yang dikumpulkan",
  sharing: "Penerima data",
  tracking: "Pelacakan & profil",
  retention: "Masa atau kriteria penyimpanan",
  control: "Akses, penghapusan & pilihan",
  changes: "Pemberitahuan perubahan kebijakan",
  usage: "Konten & penggunaan sekunder",
  transfers: "Transfer internasional",
  purpose: "Tujuan penggunaan data",
} as const;
export const coverageDetails = {
  detected:
    "Teks terkait ditemukan. Kelengkapan informasi dan praktik sebenarnya tidak diverifikasi.",
  unclear:
    "Teks terkait ada, tetapi kriteria atau cakupannya perlu ditinjau lebih lanjut.",
  excerpt:
    "Tidak terdeteksi dalam kutipan ini. Kebijakan lengkap mungkin membahasnya di bagian lain.",
  full: "Tidak terdeteksi dalam teks yang diberikan. Periksa bagian lain atau tanyakan kepada penyedia layanan.",
} as const;
