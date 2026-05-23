"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { homeHref, localeFromPathname } from "@/lib/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function FintechFooter() {
  const t = useTranslation();
  const pathname = usePathname();
  const prefix = homeHref(localeFromPathname(pathname));

  const links = [
    { href: "/about", label: t.footer.about },
    { href: "/services", label: t.footer.services },
    { href: "/contact", label: t.footer.contact },
    { href: "/swap", label: t.footer.swap },
    { href: "/card", label: t.footer.card },
  ] as const;

  return (
    <footer className="px-5 py-8 sm:px-8 sm:py-10">
      <div className="vx-container flex flex-col items-center justify-between gap-4 sm:flex-row">
        <Link href={prefix} className="text-[11px] font-light text-foreground/25">
          {t.brand}
        </Link>
        <nav className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="text-[11px] font-light text-foreground/40 transition-colors hover:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
        <span className="text-[11px] font-light text-foreground/25">{t.footer.tagline}</span>
      </div>
    </footer>
  );
}
