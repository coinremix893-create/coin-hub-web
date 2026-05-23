import { type Locale, isLocale } from "@/lib/i18n";

export const DEFAULT_LOCALE: Locale = "kr";
export const LOCALE_STORAGE_KEY = "coin-hub-locale";
export const LOCALE_CHANGE_EVENT = "coin-hub-locale-change";

export function readStoredLocale(): Locale {
  if (typeof window === "undefined") return DEFAULT_LOCALE;
  try {
    const v = sessionStorage.getItem(LOCALE_STORAGE_KEY);
    if (v && isLocale(v)) return v;
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE;
}

export function writeStoredLocale(locale: Locale): void {
  try {
    sessionStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}

export function switchLocale(locale: Locale): void {
  writeStoredLocale(locale);
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(LOCALE_CHANGE_EVENT, { detail: locale }));
  }
}

/** Routes like /login, /account — locale comes from storage, not URL prefix. */
export function isStandaloneRoute(pathname: string): boolean {
  const seg = pathname.split("/").filter(Boolean)[0] ?? "";
  return !seg || !isLocale(seg);
}

export function localeFromPathname(pathname: string): Locale {
  const seg = pathname.split("/").filter(Boolean)[0];
  if (seg && isLocale(seg)) return seg;
  return readStoredLocale();
}

export function homeHref(locale: Locale): string {
  return `/${locale}`;
}

export function homeHash(locale: Locale, id: string): string {
  return `/${locale}#${id}`;
}
