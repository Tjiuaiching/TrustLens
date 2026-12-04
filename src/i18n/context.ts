import { createContext, useContext } from "react";
import type { Locale } from "./messages";
import {
  formatNumber,
  translate,
  type Parameters,
  type TranslationKey,
} from "./translate";

export const LanguageContext = createContext<{
  locale: Locale;
  setLocale: (locale: Locale) => void;
}>({ locale: "en", setLocale: () => {} });
export function useLanguage() {
  const { locale, setLocale } = useContext(LanguageContext);
  return {
    locale,
    setLocale,
    t: (key: TranslationKey, parameters?: Parameters) =>
      translate(locale, key, parameters),
    number: (value: number) => formatNumber(locale, value),
  };
}
