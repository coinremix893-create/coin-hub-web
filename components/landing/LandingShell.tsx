"use client";

import { GaslessTransferSection } from "@/components/fintech/GaslessTransferSection";
import { VirtualCardSection } from "@/components/fintech/VirtualCardSection";
import { FintechFooter } from "@/components/fintech/FintechFooter";
import { FintechNav } from "@/components/fintech/FintechNav";
import { SwapPreview } from "@/components/fintech/SwapPreview";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { AuditTerminalGate } from "@/components/landing/AuditTerminalGate";
import { FaqJsonLd } from "@/components/seo/FaqJsonLd";
import { getTranslation, type Locale } from "@/lib/i18n";
import { homeHash } from "@/lib/locale";
import Link from "next/link";

type Props = {
  locale: Locale;
};

export function LandingShell({ locale }: Props) {
  const t = getTranslation(locale);

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen bg-background text-foreground">
        <FaqJsonLd />
        <FintechNav />

        <section className="scroll-mt-24 px-5 pb-20 pt-32 sm:px-8 sm:pb-32 sm:pt-40">
          <div className="vx-container">
            <h1 className="bg-gradient-to-br from-foreground via-foreground to-foreground/60 bg-clip-text text-[clamp(3rem,10vw,7rem)] font-semibold leading-[0.9] tracking-[-0.045em] text-transparent">
              {t.hero.title}
            </h1>
            <p className="mt-6 max-w-md text-[15px] font-light leading-[1.6] text-foreground/40 sm:mt-8 sm:text-[17px]">
              {t.hero.subtitle}
            </p>
            <p className="mt-4 text-[12px] font-medium tracking-wide text-foreground/30">{t.hero.trust}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={homeHash(locale, "scanner")} className="vx-btn-primary">
                {t.hero.ctaScan}
              </Link>
              <Link href="/swap" className="vx-btn-secondary">
                {t.hero.ctaSwap}
              </Link>
            </div>
          </div>
        </section>

        <section id="scanner" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="vx-container">
            <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
              <div>
                <p className="vx-label">{t.scanner.label}</p>
                <h2 className="vx-heading">{t.scanner.title}</h2>
                <p className="vx-body">{t.scanner.description}</p>
              </div>
              <div className="lg:pt-6">
                <AuditTerminalGate />
              </div>
            </div>
          </div>
        </section>

        <section id="swap" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
          <div className="vx-container">
            <div className="rounded-[2rem] bg-gradient-to-br from-foreground via-foreground to-foreground/95 p-6 text-background sm:rounded-[2.5rem] sm:p-10 lg:p-16">
              <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
                <div>
                  <p className="vx-label-muted">{t.swap.label}</p>
                  <h2 className="vx-heading">{t.swap.title}</h2>
                  <p className="vx-body-on-dark">{t.swap.description}</p>
                </div>
                <SwapPreview />
              </div>
            </div>
          </div>
        </section>

        <VirtualCardSection />
        <GaslessTransferSection />
        <FintechFooter />
      </div>
    </LocaleProvider>
  );
}
