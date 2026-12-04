import { useEffect, useState, type ReactNode } from "react";
import { LanguageContext } from "./context";
import type { Locale } from "./messages";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, updateLocale] = useState<Locale>(() => {
    try {
      return localStorage.getItem("trustlens.locale") === "id" ? "id" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);
  const setLocale = (next: Locale) => {
    updateLocale(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("trustlens.locale", next);
    } catch {
      /* The switch still works when browser storage is unavailable. */
    }
  };
  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}
