"use client";

import { CardEligibilityGate } from "@/components/card/CardEligibilityGate";
import { CardProductGrid } from "@/components/card/CardProductGrid";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import { useWalletEligibility } from "@/hooks/useWalletEligibility";
import Link from "next/link";

const FEATURES = [
  { key: "payAnywhere" as const, icon: "💳" },
  { key: "cashback" as const, icon: "↩" },
  { key: "rewards" as const, icon: "🎁" },
];

export function VirtualCardSection() {
  const t = useTranslation();
  const eligibilityHook = useWalletEligibility();

  return (
    <section id="card" className="scroll-mt-24 border-t border-foreground/[0.04] px-5 py-16 sm:px-8 sm:py-24">
      <div className="vx-container">
        <div className="mb-10 flex flex-col gap-8 lg:mb-14 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <span className="rounded-md border border-foreground/10 px-2 py-1 text-[10px] font-bold tracking-widest text-foreground/50">
                VISA
              </span>
              <span className="rounded-md border border-foreground/10 px-2 py-1 text-[10px] font-bold tracking-widest text-foreground/50">
                Mastercard
              </span>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-[10px] font-medium text-emerald-700">
                {t.card.virtualBadge}
              </span>
            </div>
            <p className="vx-label">{t.card.label}</p>
            <h2 className="vx-heading">{t.card.title}</h2>
            <p className="vx-body mt-2">{t.card.subtitle}</p>
          </div>

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:max-w-md">
            {FEATURES.map(({ key, icon }) => (
              <div
                key={key}
                className="rounded-2xl border border-foreground/[0.05] bg-foreground/[0.02] px-4 py-3"
              >
                <span className="text-base">{icon}</span>
                <p className="mt-1 text-[12px] font-medium">{t.card.features[key]}</p>
              </div>
            ))}
          </div>
        </div>

        <CardEligibilityGate compact autoCheck hook={eligibilityHook} />

        <div className="relative mt-8 overflow-hidden rounded-[2rem] border border-foreground/[0.06] bg-gradient-to-r from-neutral-950 via-neutral-900 to-emerald-950 p-6 text-white sm:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(16,185,129,0.18),transparent_45%)]" />
          <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">VIP</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight sm:text-[26px]">
                {t.card.vip.title}
              </h3>
              <p className="mt-2 max-w-md text-[13px] font-light text-white/55">{t.card.vip.subtitle}</p>
            </div>
            <button
              type="button"
              disabled
              className="inline-flex h-11 items-center justify-center rounded-full bg-white/10 px-6 text-[13px] font-medium text-white/70"
            >
              {t.card.comingSoon}
            </button>
          </div>
        </div>

        <div className="mt-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <p className="text-[13px] text-foreground/45">{t.card.selectHint}</p>
            <Link href="/card" className="text-[13px] font-medium text-foreground/55 hover:text-foreground">
              {t.card.viewAll} →
            </Link>
          </div>
          <CardProductGrid eligible={eligibilityHook.eligible} />
        </div>
      </div>
    </section>
  );
}
