"use client";

import { ContentCard } from "@/components/landing/ContentCard";
import { useTranslation } from "@/components/i18n/LocaleProvider";

export function ContactContent() {
  const t = useTranslation().pages.contact;

  return (
    <>
      <ContentCard>
        <ul className="space-y-4">
          {t.faq.map((item) => (
            <li key={item.q} className="border-b border-foreground/[0.06] pb-4 last:border-0 last:pb-0">
              <h3 className="text-sm font-semibold text-foreground">{item.q}</h3>
              <p className="mt-1 text-sm text-foreground/50">{item.a}</p>
            </li>
          ))}
        </ul>
      </ContentCard>

      <ContentCard className="mt-4" variant="muted">
        <h2 className="text-base font-semibold text-foreground">{t.detailsTitle}</h2>
        <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-foreground/50">
          {t.details.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ContentCard>
    </>
  );
}
