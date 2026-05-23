"use client";

import { FintechFooter } from "@/components/fintech/FintechFooter";
import { FintechNav } from "@/components/fintech/FintechNav";
import { LocaleProvider, useTranslation } from "@/components/i18n/LocaleProvider";
import { SwapPanel } from "@/components/swap/SwapPanel";
import { useSyncedLocale } from "@/hooks/useSyncedLocale";
import { Suspense } from "react";

function SwapFallback() {
  return (
    <div className="flex h-48 items-center justify-center rounded-2xl bg-background/[0.06]">
      <span className="h-5 w-5 animate-spin rounded-full border-2 border-background/20 border-t-background/70" />
    </div>
  );
}

function SwapMain() {
  const t = useTranslation();

  return (
    <main className="px-5 pb-20 pt-28 sm:px-8 sm:pt-32">
      <div className="vx-container max-w-2xl">
        <div className="rounded-[2rem] bg-gradient-to-br from-foreground via-foreground to-foreground/95 p-6 text-background sm:rounded-[2.5rem] sm:p-10">
          <p className="vx-label-muted">{t.swap.label}</p>
          <h1 className="vx-heading">{t.swap.title}</h1>
          <p className="vx-body-on-dark mb-8">{t.swap.description}</p>
          <Suspense fallback={<SwapFallback />}>
            <SwapPanel variant="dark" />
          </Suspense>
        </div>
      </div>
    </main>
  );
}

export function SwapPageShell() {
  const locale = useSyncedLocale();

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen bg-background text-foreground">
        <FintechNav />
        <SwapMain />
        <FintechFooter />
      </div>
    </LocaleProvider>
  );
}
