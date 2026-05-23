"use client";

import { ContentCard } from "@/components/landing/ContentCard";
import { useTranslation } from "@/components/i18n/LocaleProvider";

export function ServicesContent() {
  const t = useTranslation().pages.services;

  return (
    <>
      <ul className="space-y-4">
        {t.steps.map((s) => (
          <li key={s.title}>
            <ContentCard>
              <h3 className="text-base font-semibold text-foreground">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/50">{s.body}</p>
            </ContentCard>
          </li>
        ))}
      </ul>

      <ContentCard className="mt-4" variant="muted">
        <h3 className="text-base font-semibold text-foreground">{t.useCasesTitle}</h3>
        <ul className="mt-3 list-inside list-disc space-y-2 text-sm text-foreground/50">
          {t.useCases.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ContentCard>
    </>
  );
}
