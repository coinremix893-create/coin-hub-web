"use client";

import { CardVisual } from "@/components/card/CardVisual";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import { CARD_PRODUCTS } from "@/lib/card/products";

type Props = {
  eligible: boolean;
};

export function CardProductGrid({ eligible }: Props) {
  const t = useTranslation();

  return (
    <div className="-mx-5 sm:mx-0">
      <div
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 pt-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:grid md:grid-cols-2 md:gap-4 md:overflow-visible md:px-0 md:pb-0 md:pt-0 xl:grid-cols-4"
        role="list"
      >
        {CARD_PRODUCTS.map((product) => {
          const isComingSoon = product.comingSoon === true;
          const canApply = eligible && !isComingSoon;

          return (
            <article
              key={product.id}
              role="listitem"
              className="flex w-[min(88vw,320px)] shrink-0 snap-center flex-col rounded-3xl border border-foreground/[0.06] bg-background p-4 shadow-[0_1px_0_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_12px_40px_-16px_rgba(0,0,0,0.12)] sm:w-[min(84vw,340px)] sm:p-5 md:h-full md:w-auto md:max-w-none md:shrink"
            >
              <div className="mb-4 flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-medium uppercase tracking-wide text-emerald-600/80">
                    {product.currency}
                  </p>
                  <h3 className="text-[17px] font-semibold tracking-tight sm:text-[18px]">
                    {t.card.tiers[product.tierKey]}
                  </h3>
                </div>
                {isComingSoon ? (
                  <span className="shrink-0 rounded-full bg-foreground/[0.04] px-2 py-0.5 text-[10px] font-medium text-foreground/45">
                    {t.card.comingSoon}
                  </span>
                ) : null}
              </div>

              <CardVisual product={product} brandName={t.brand} />

              <dl className="mt-5 space-y-2.5 text-[12px]">
                <SpecRow label={t.card.spec.fiat} value={product.currency} />
                <SpecRow label={t.card.spec.issuer} value={t.card.issuers[product.issuerKey]} />
                <SpecRow label={t.card.spec.activation} value={product.activationFee} />
                <SpecRow label={t.card.spec.topUp} value={product.topUp} />
              </dl>

              <div className="mt-4 space-y-1 text-[12px] text-foreground/40">
                <div className="flex items-center justify-between gap-2">
                  <span>{t.card.spec.fees}</span>
                  <span className="shrink-0 text-foreground/55">{t.card.view}</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span>{t.card.spec.guide}</span>
                  <span className="shrink-0 text-foreground/55">{t.card.view}</span>
                </div>
              </div>

              <button
                type="button"
                disabled={!canApply}
                className="vx-btn-primary mt-5 w-full disabled:cursor-not-allowed md:mt-auto"
                title={
                  isComingSoon
                    ? t.card.comingSoon
                    : !eligible
                      ? t.card.eligibility.lockedTitle
                      : t.card.applySoon
                }
              >
                {isComingSoon
                  ? t.card.comingSoon
                  : canApply
                    ? t.card.applySoon
                    : t.card.eligibility.checkFirst}
              </button>
            </article>
          );
        })}
      </div>
    </div>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-start justify-between gap-3 border-b border-foreground/[0.04] pb-2 sm:items-center">
      <dt className="min-w-0 flex-1 text-foreground/40">{label}</dt>
      <dd className="shrink-0 text-right font-medium text-foreground/70">{value}</dd>
    </div>
  );
}
