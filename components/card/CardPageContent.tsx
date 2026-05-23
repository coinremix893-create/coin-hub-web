"use client";

import { CardEligibilityGate } from "@/components/card/CardEligibilityGate";
import { CardProductGrid } from "@/components/card/CardProductGrid";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import { useWalletEligibility } from "@/hooks/useWalletEligibility";

export function CardPageContent() {
  const t = useTranslation();
  const eligibilityHook = useWalletEligibility();

  return (
    <div className="space-y-10">
      <div className="rounded-3xl border border-foreground/[0.06] bg-foreground/[0.02] p-5 sm:p-6">
        <div className="mb-4 flex flex-wrap items-center gap-2">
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
        <p className="text-[14px] font-light leading-relaxed text-foreground/50">{t.card.pageIntro}</p>
      </div>

      <CardEligibilityGate autoCheck hook={eligibilityHook} />
      <CardProductGrid eligible={eligibilityHook.eligible} />
    </div>
  );
}
