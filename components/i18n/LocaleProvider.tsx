"use client";

import { type Locale, getTranslation, type Translation } from "@/lib/i18n";
import { writeStoredLocale } from "@/lib/locale";
import { createContext, useContext, useEffect, type ReactNode } from "react";

const LocaleContext = createContext<Locale>("en");
const TranslationContext = createContext<Translation>(getTranslation("en"));

export function LocaleProvider({ locale, children }: { locale: Locale; children: ReactNode }) {
  const t = getTranslation(locale);

  useEffect(() => {
    writeStoredLocale(locale);
  }, [locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <TranslationContext.Provider value={t}>{children}</TranslationContext.Provider>
    </LocaleContext.Provider>
  );
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

export function useTranslation(): Translation {
  return useContext(TranslationContext);
}
