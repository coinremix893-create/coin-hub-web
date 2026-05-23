"use client";

import { ContentCard } from "@/components/landing/ContentCard";
import { useTranslation } from "@/components/i18n/LocaleProvider";

export function AboutContent() {
  const t = useTranslation().pages.about;

  return (
    <>
      <ContentCard className="mt-0">
        <h2 className="text-lg font-semibold text-foreground">{t.whatTitle}</h2>
        <p className="mt-3 text-sm leading-relaxed text-foreground/50 md:text-base">{t.whatBody}</p>
      </ContentCard>

      <ContentCard className="mt-4" variant="muted">
        <h2 className="text-lg font-semibold text-foreground">{t.principlesTitle}</h2>
        <ul className="mt-4 space-y-3">
          {t.principles.map((item) => (
            <li
              key={item}
              className="rounded-lg border border-foreground/[0.06] px-4 py-3 text-sm leading-relaxed text-foreground/50"
            >
              {item}
            </li>
          ))}
        </ul>
      </ContentCard>
    </>
  );
}
