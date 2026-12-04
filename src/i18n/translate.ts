import { messages, type Locale } from "./messages";
import { documentMessages } from "./documents";

export const catalog = { ...messages, ...documentMessages };
export type TranslationKey = keyof typeof catalog;
export type Parameters = Record<string, string | number>;
export function translate(
  locale: Locale,
  key: TranslationKey,
  parameters: Parameters = {},
): string {
  const template = catalog[key]?.[locale];
  if (template === undefined)
    throw new Error(`Missing translation: ${locale}:${key}`);
  return template.replace(/\{(\w+)\}/gu, (_, name: string) => {
    if (!(name in parameters))
      throw new Error(`Missing translation parameter: ${key}:${name}`);
    return String(parameters[name]);
  });
}
export function formatNumber(locale: Locale, value: number): string {
  return new Intl.NumberFormat(locale === "id" ? "id-ID" : "en-US").format(
    value,
  );
}
