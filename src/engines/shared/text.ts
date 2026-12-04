import type { Evidence } from "../../types/analysis";

export interface NormalizedText {
  text: string;
  starts: number[];
  ends: number[];
}

/** Normalize per code point and retain UTF-16 offsets for exact JS string slices. */
export function normalizeText(original: string): NormalizedText {
  let text = "";
  const starts: number[] = [],
    ends: number[] = [];
  let offset = 0;
  for (const point of original) {
    const normalized = point
      .normalize("NFKC")
      .toLowerCase()
      .replace(/[’‘]/gu, "'")
      .replace(/\s/gu, " ");
    text += normalized;
    for (let i = 0; i < normalized.length; i++) {
      starts.push(offset);
      ends.push(offset + point.length);
    }
    offset += point.length;
  }
  return { text, starts, ends };
}

export function originalEvidence(
  original: string,
  normalized: NormalizedText,
  start: number,
  length: number,
): Evidence {
  const first = normalized.starts[start] ?? 0;
  const last = normalized.ends[start + length - 1] ?? first;
  return { text: original.slice(first, last), start: first, end: last };
}

export function clauseAt(
  text: string,
  start: number,
  end: number,
): { before: string; whole: string } {
  const left =
    text
      .slice(Math.max(0, start - 300), start)
      .split(/[.!?;](?:\s|$)|\b(?:but|however|tetapi|namun)\b/u)
      .at(-1) ?? "";
  const right =
    text
      .slice(end, end + 300)
      .split(/[.!?;](?:\s|$)|\b(?:but|however|tetapi|namun)\b/u)[0] ?? "";
  return { before: left, whole: left + text.slice(start, end) + right };
}

export function isNegated(before: string, match: string): boolean {
  const prefix = before.slice(-85);
  return (
    /\b(?:never|not|no|don't|doesn't|won't|cannot|can't|jangan|tidak|tak|dilarang|bukan)\b[^,;:]{0,65}$/u.test(
      prefix,
    ) ||
    /\b(?:do not|never|jangan|tidak akan|tidak dapat|cannot)\s/u.test(match)
  );
}

export function detectLanguage(
  text: string,
): "en" | "id" | "mixed" | "unknown" {
  // Host/path labels and email addresses do not establish the message language.
  const prose = text.replace(
    /\b(?:https?:\/\/|www\.)[^\s<>"']+|[\p{L}\d._%+-]+@[\p{L}\d.-]+/gu,
    "",
  );
  const tokens = prose.match(/[\p{L}]+/gu) ?? [];
  const en = new Set([
    "only",
    "when",
    "choose",
    "application",
    "device",
    "identifiers",
    "partners",
    "content",
    "grant",
    "rights",
    "camera",
    "images",
    "processed",
    "uploaded",
    "use",
    "changes",
    "settings",
    "notice",
    "parcel",
    "delivery",
    "address",
    "update",
    "before",
    "work",
    "deposit",
    "salary",
    "guarantee",
    "investment",
    "lend",
    "phone",
    "number",
    "the",
    "your",
    "you",
    "we",
    "our",
    "is",
    "are",
    "to",
    "for",
    "please",
    "send",
    "data",
    "account",
    "this",
    "information",
    "with",
    "will",
    "not",
    "never",
    "share",
    "may",
    "payment",
    "retain",
    "collect",
    "policy",
  ]);
  const id = new Set([
    "sudah",
    "tiba",
    "paket",
    "alamat",
    "penerima",
    "antar",
    "mohon",
    "melalui",
    "halaman",
    "sebelum",
    "pengirim",
    "aku",
    "ma",
    "hp",
    "rusak",
    "pakai",
    "nomor",
    "teman",
    "uang",
    "pinjam",
    "telepon",
    "biaya",
    "kerja",
    "informasi",
    "pengguna",
    "mitra",
    "usaha",
    "persetujuan",
    "ketentuan",
    "berubah",
    "pemberitahuan",
    "komersial",
    "memanfaatkan",
    "perangkat",
    "diproses",
    "konten",
    "hak",
    "kode",
    "kak",
    "bisa",
    "tolong",
    "cek",
    "gak",
    "nggak",
    "ponsel",
    "kirimkan",
    "anda",
    "kami",
    "kamu",
    "yang",
    "dan",
    "untuk",
    "dengan",
    "ini",
    "akun",
    "segera",
    "kirim",
    "jangan",
    "tidak",
    "pada",
    "dari",
    "akan",
    "adalah",
    "silakan",
    "data",
    "pribadi",
    "pembayaran",
    "kebijakan",
    "simpan",
  ]);
  let a = 0,
    b = 0;
  for (const token of tokens) {
    if (en.has(token) && token !== "data") a++;
    if (id.has(token) && token !== "data") b++;
  }
  if ((a + b) / Math.max(1, tokens.length) < 0.08) return "unknown";
  if (a >= 2 && b >= 2) return "mixed";
  if (a >= 2) return "en";
  if (b >= 2) return "id";
  return "unknown";
}
