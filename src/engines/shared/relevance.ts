/** Domain context is independent of risk findings and never adds concern points. */
export function privacyRelevant(text: string): boolean {
  return (
    /\b(?:privacy|personal (?:data|information)|data pribadi|kebijakan privasi)\b/u.test(
      text,
    ) ||
    (/\b(?:information|data|identifiers?|records|informasi|pengenal|catatan)\b/u.test(
      text,
    ) &&
      /\b(?:collect|process|use|receive|retain|delete|share|disclose|partners?|consent|memanfaatkan|menggunakan|diteruskan|menerima|menyimpan|dibagikan|mitra|persetujuan)\b/u.test(
        text,
      )) ||
    (/\b(?:camera|microphone|location|images?|audio|kamera|mikrofon|lokasi|foto|gambar)\b/u.test(
      text,
    ) &&
      /\b(?:access(?:es)?|permission|processed|device|choose|upload(?:ed)?|izin|diproses|perangkat|unggah|persetujuan)\b/u.test(
        text,
      )) ||
    (/\b(?:content|konten|videos?|photos?)\b/u.test(text) &&
      /\b(?:grant|licen[cs]e|rights?|hak|lisensi|menggunakan)\b/u.test(text))
  );
}
export function messageRelevant(text: string): boolean {
  return /\b(?:(?:verify|restore|review)\s+(?:your\s+)?account|(?:verifikasi|periksa)\s+akun|(?:update|perbarui)\s+(?:alamat|address)|(?:parcel|paket)\b[^.!?;]{0,50}\b(?:delivery|address|alamat|dikirim|pengirim))\b/u.test(
    text,
  );
}
