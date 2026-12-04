import { clauseAt, isNegated } from "../shared/text";
import type { RuleMatchContext } from "../../types/analysis";

export const SECURITY_SCARE =
  /\b(?:aktivitas\s+(?:yang\s+)?tidak\s+biasa|aktivitas\s+mencurigakan|percobaan\s+(?:login|masuk)\s+(?:yang\s+)?tidak\s+dikenal|akun\s+(?:email\s+)?(?:anda\s+)?bermasalah|unusual\s+(?:account\s+)?activity|suspicious\s+(?:login|account)\s+activity|unauthori[sz]ed\s+access\s+detected)\b/gu;
export const TECHNICAL_AUTHORITY =
  /\b(?:dukungan\s+teknis|tim\s+it|administrator\s+email|layanan\s+pelanggan|technical\s+support|it\s+helpdesk|email\s+administrator)\b/gu;
export const ACCOUNT_VERIFICATION =
  /\b(?:(?:verify|validate)\s+(?:(?:your|the|new)\s+){0,2}(?:(?:e-?mail)\s+)?(?:account|email(?:\s+address)?)|confirm\s+(?:your\s+)?identity|(?:verifikasi|validasi)\s+(?:ulang\s+)?(?:akun(?:\s+email)?(?:\s+anda)?|email(?:\s+anda)?)|konfirmasi\s+identitas(?:\s+anda)?|(?:lakukan|melakukan)\s+(?:proses\s+)?verifikasi)\b/gu;
export const LINK_DIRECTIVE =
  /\b(?:(?:click|tap|open|follow|visit|access|check|review)\b[^.!?;]{0,80}?\b(?:link|page|website|https?|www|verify|verification)|(?:klik|buka|kunjungi|tekan|periksa|akses|tinjau)\b[^.!?;]{0,80}?\b(?:tautan|link|halaman|laman|https?|verifikasi)|(?:verify|validate|confirm)\s+(?:using|via|through)\s+(?:(?:this|the|following)\s+)?(?:link|page))\b/gu;

/** These descriptive Indonesian scare phrases do not negate a later request. */
function requestPrefix(before: string): string {
  return before.replace(
    /\b(?:aktivitas\s+(?:yang\s+)?tidak\s+biasa|percobaan\s+(?:login|masuk)\s+(?:yang\s+)?tidak\s+dikenal)\b/gu,
    "",
  );
}
export function isAffirmative(
  text: string,
  start: number,
  match: string,
): boolean {
  return !isNegated(
    requestPrefix(clauseAt(text, start, start + match.length).before),
    match,
  );
}
export function hasAffirmative(text: string, pattern: RegExp): boolean {
  return [...text.matchAll(new RegExp(pattern.source, "gu"))].some((match) =>
    isAffirmative(text, match.index, match[0]),
  );
}
function directsToOfficialApp(
  text: string,
  start: number,
  match: string,
): boolean {
  const clause = clauseAt(text, start, start + match.length).whole;
  return (
    /\b(?:through|via|using|in|open(?:ing)?|melalui|lewat|di|buka)\s+(?:(?:the|your|an)\s+)?(?:official\s+app(?:lication)?|aplikasi\s+resmi)\b/u.test(
      clause,
    ) && !new RegExp(LINK_DIRECTIVE.source, "u").test(clause)
  );
}
function hasLinkVerification(text: string): boolean {
  return [...text.matchAll(new RegExp(ACCOUNT_VERIFICATION.source, "gu"))].some(
    (match) =>
      isAffirmative(text, match.index, match[0]) &&
      !directsToOfficialApp(text, match.index, match[0]),
  );
}
export function isScarePhrase(match: string): boolean {
  return new RegExp(`^(?:${SECURITY_SCARE.source})$`, "u").test(match);
}
export function isTechnicalRole(match: string): boolean {
  return new RegExp(`^(?:${TECHNICAL_AUTHORITY.source})$`, "u").test(match);
}
export function hasSuppliedUrl(text: string): boolean {
  for (const match of text.matchAll(/\b(?:https?:\/\/|www\.)[^\s<>"']+/gu)) {
    try {
      const url = new URL(
        match[0].startsWith("www.") ? `https://${match[0]}` : match[0],
      );
      if (url.hostname) return true;
    } catch {
      /* Invalid URL syntax is not contextual link evidence. */
    }
  }
  return false;
}
export function hasSecurityVerificationLink(text: string): boolean {
  return (
    hasSuppliedUrl(text) &&
    hasAffirmative(text, SECURITY_SCARE) &&
    hasLinkVerification(text)
  );
}
export function nearMatch(location: RuleMatchContext, radius: number): string {
  return location.text.slice(
    Math.max(0, location.start - radius),
    location.end + radius,
  );
}
export function authorityRequest(
  context: string,
  match: string,
  location?: RuleMatchContext,
): boolean {
  if (!isTechnicalRole(match)) {
    return hasAffirmative(
      context,
      /\b(?:send|share|provide|enter|confirm|reply|give|tell|submit|verify|kirim|bagikan|berikan|masukkan|sebutkan|konfirmasi|balas|verifikasi)\b/gu,
    );
  }
  const nearby = location ? nearMatch(location, 600) : context;
  return (
    hasSecurityVerificationLink(nearby) ||
    hasAffirmative(
      context,
      /\b(?:send|share|provide|enter|kirim(?:kan)?|bagikan|berikan|masukkan)\b[^.!?;]{0,65}\b(?:otp|password|pin|verification\s+code|kata\s+sandi|kode\s+verifikasi)|\b(?:pay|transfer|install|download|bayar|pasang|unduh|instal)\b/gu,
    )
  );
}
export function contextualScare(context: string, match: string): boolean {
  return (
    !isScarePhrase(match) ||
    (hasSuppliedUrl(context) &&
      (hasLinkVerification(context) || hasAffirmative(context, LINK_DIRECTIVE)))
  );
}
export function contextualLink(
  context: string,
  match: string,
  location?: RuleMatchContext,
): boolean {
  if (location && !isAffirmative(location.text, location.start, match))
    return false;
  if (location && directsToOfficialApp(location.text, location.start, match))
    return false;
  // Explicit link directions retain the existing low-weight observation. An
  // ordinary account-verification phrase needs a supplied URL, never a secret.
  return (
    /\b(?:link|tautan|https?|www)\b/u.test(match) || hasSuppliedUrl(context)
  );
}

/** Deliberately narrow lexical shape, never a platform/reputation blacklist. */
export function hasOpaqueSubdomains(host: string): boolean {
  const labels = host.split(".").slice(0, -2);
  const opaque = (label: string) =>
    /^[a-z\d]{8,40}$/u.test(label) &&
    (label.match(/\d/gu)?.length ?? 0) >= 3 &&
    (label.match(/[a-z]/gu)?.length ?? 0) >= 2;
  return labels.some(
    (label, index) =>
      opaque(label) && Boolean(labels[index + 1] && opaque(labels[index + 1]!)),
  );
}
