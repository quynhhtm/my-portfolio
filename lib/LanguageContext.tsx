"use client";

import { createContext, useContext, useState, ReactNode } from "react";
import { translations, Locale } from "./i18n";

interface LanguageContextType {
  locale: Locale;
  t: (typeof translations)[Locale];
  toggleLocale: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");

  const toggleLocale = () => setLocale((prev) => (prev === "vi" ? "en" : "vi"));

  return (
    <LanguageContext.Provider
      value={{ locale, t: translations[locale], toggleLocale }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used inside LanguageProvider");
  return ctx;
}
