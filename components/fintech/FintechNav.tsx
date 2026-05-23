"use client";

import { NavAccountLink } from "@/components/fintech/NavAccountLink";
import { useTranslation, useLocale } from "@/components/i18n/LocaleProvider";
import { useSectionSpy } from "@/hooks/useSectionSpy";
import { isLocale, languageLabels, locales } from "@/lib/i18n";
import {
  homeHash,
  homeHref,
  isStandaloneRoute,
  localeFromPathname,
  switchLocale,
  writeStoredLocale,
} from "@/lib/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

const SECTION_IDS = ["scanner", "swap", "card", "gasless"] as const;

function LocaleSwitchControl({
  target,
  active,
  onSelect,
}: {
  target: (typeof locales)[number];
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`transition-colors duration-300 hover:text-foreground ${active ? "text-foreground" : ""}`}
    >
      {languageLabels[target]}
    </button>
  );
}

export function FintechNav() {
  const t = useTranslation();
  const pathname = usePathname();
  const contextLocale = useLocale();
  const standalone = isStandaloneRoute(pathname);
  const pathLocale = localeFromPathname(pathname);
  const activeLocale = standalone ? contextLocale : pathLocale;
  const activeSection = useSectionSpy([...SECTION_IDS]);
  const firstSeg = pathname.split("/").filter(Boolean)[0] ?? "";
  const onHome = isLocale(firstSeg);
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    close();
  }, [pathname, close]);

  const navLinks = [
    { id: "scanner" as const, href: homeHash(activeLocale, "scanner"), label: t.nav.scanner },
    { id: "swap" as const, href: homeHash(activeLocale, "swap"), label: t.nav.swap },
    { id: "card" as const, href: homeHash(activeLocale, "card"), label: t.nav.card },
    { id: "gasless" as const, href: homeHash(activeLocale, "gasless"), label: t.nav.gasless },
  ] as const;

  const linkClass = (sectionId: string) => {
    const active = onHome && activeSection === sectionId;
    return `text-[13px] transition-colors duration-300 hover:text-foreground ${
      active ? "font-medium text-foreground" : "text-foreground/40"
    }`;
  };

  const renderLocaleSwitch = (closeMenu?: () => void) =>
    locales.map((l, i) => (
      <span key={l} className="flex items-center">
        {i > 0 ? <span className="mx-1 text-foreground/15">/</span> : null}
        {standalone ? (
          <LocaleSwitchControl
            target={l}
            active={activeLocale === l}
            onSelect={() => {
              switchLocale(l);
              closeMenu?.();
            }}
          />
        ) : (
          <Link
            href={homeHref(l)}
            onClick={() => {
              writeStoredLocale(l);
              closeMenu?.();
            }}
            className={`transition-colors duration-300 hover:text-foreground ${activeLocale === l ? "text-foreground" : ""}`}
          >
            {languageLabels[l]}
          </Link>
        )}
      </span>
    ));

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-foreground/[0.04] bg-background/80 backdrop-blur-xl">
      <div className="vx-container flex h-14 items-center justify-between">
        <Link href={homeHref(activeLocale)} className="text-[15px] font-semibold tracking-tight">
          {t.brand}
        </Link>

        <div className="flex items-center gap-5 sm:gap-8">
          <div className="hidden items-center gap-6 sm:flex">
            {navLinks.map(({ id, href, label }) => (
              <Link key={id} href={href} className={linkClass(id)}>
                {label}
              </Link>
            ))}
          </div>
          <NavAccountLink />
          <div className="hidden items-center gap-1.5 text-[11px] text-foreground/30 sm:flex">
            {renderLocaleSwitch()}
          </div>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-foreground/10 sm:hidden"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {open ? (
        <div className="border-t border-foreground/[0.06] bg-background px-5 py-3 sm:hidden">
          {navLinks.map(({ id, href, label }) => (
            <Link key={id} href={href} className={`block py-2.5 text-sm ${linkClass(id)}`} onClick={close}>
              {label}
            </Link>
          ))}
          <div className="mt-3 flex items-center gap-1.5 border-t border-foreground/[0.06] pt-3 text-[11px] text-foreground/30">
            {renderLocaleSwitch(close)}
          </div>
        </div>
      ) : null}
    </nav>
  );
}
