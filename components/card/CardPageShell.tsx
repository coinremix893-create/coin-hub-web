"use client";

import { CardPageContent } from "@/components/card/CardPageContent";
import { FintechFooter } from "@/components/fintech/FintechFooter";
import { FintechNav } from "@/components/fintech/FintechNav";
import { LocaleProvider, useTranslation } from "@/components/i18n/LocaleProvider";
import { PageHeader } from "@/components/landing/PageHeader";
import { useSyncedLocale } from "@/hooks/useSyncedLocale";

function CardPageInner() {
  const t = useTranslation();
  return (
    <>
      <PageHeader
        eyebrow={t.card.label}
        title={t.card.title}
        subtitle={t.card.subtitle}
        center={false}
      />
      <div className="mt-10">
        <CardPageContent />
      </div>
    </>
  );
}

export function CardPageShell() {
  const locale = useSyncedLocale();

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen bg-background text-foreground">
        <FintechNav />
        <main className="px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
          <div className="vx-container max-w-5xl">
            <CardPageInner />
          </div>
        </main>
        <FintechFooter />
      </div>
    </LocaleProvider>
  );
}
