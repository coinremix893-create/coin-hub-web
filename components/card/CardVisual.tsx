"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { CardProduct } from "@/lib/card/products";

type Props = {
  product: CardProduct;
  brandName: string;
};

/** ISO/IEC 7810 ID-1 — 85.60 × 53.98 mm ≈ 1.586:1 */

const CARD_THEMES: Record<
  CardProduct["id"],
  {
    shell: string;
    glow: string;
    chip: string;
    accent: string;
    networkColor: string;
  }
> = {
  "hkd-pro": {
    shell: "bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950",
    glow: "bg-[radial-gradient(circle_at_15%_10%,rgba(52,211,153,0.35),transparent_50%)]",
    chip: "bg-gradient-to-br from-amber-200/90 to-amber-400/70",
    accent: "text-emerald-200/80",
    networkColor: "text-white/90",
  },
  "usd-master": {
    shell: "bg-gradient-to-br from-zinc-900 via-neutral-900 to-orange-950",
    glow: "bg-[radial-gradient(circle_at_80%_20%,rgba(251,146,60,0.25),transparent_45%)]",
    chip: "bg-gradient-to-br from-orange-300/90 to-red-400/70",
    accent: "text-orange-200/80",
    networkColor: "text-orange-100",
  },
  "usd-pro": {
    shell: "bg-gradient-to-br from-slate-800 via-blue-950 to-indigo-950",
    glow: "bg-[radial-gradient(circle_at_70%_0%,rgba(96,165,250,0.28),transparent_48%)]",
    chip: "bg-gradient-to-br from-sky-200/90 to-blue-300/70",
    accent: "text-sky-200/80",
    networkColor: "text-white/90",
  },
  "usd-premium": {
    shell: "bg-gradient-to-br from-neutral-950 via-zinc-900 to-stone-800",
    glow: "bg-[radial-gradient(circle_at_20%_15%,rgba(250,204,21,0.18),transparent_50%)]",
    chip: "bg-gradient-to-br from-yellow-200/95 to-amber-500/80",
    accent: "text-amber-200/90",
    networkColor: "text-amber-100",
  },
};

export function CardVisual({ product, brandName }: Props) {
  const t = useTranslation();
  const theme = CARD_THEMES[product.id];
  const networkLabel = product.network === "visa" ? "VISA" : "Mastercard";
  const isMastercard = product.network === "mastercard";

  return (
    <div className="group relative w-full pb-2">
      <div
        className={`relative aspect-[1.586/1] w-full overflow-hidden rounded-[14px] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.55)] ring-1 ring-black/10 transition-transform duration-300 group-hover:scale-[1.01] ${theme.shell}`}
      >
        <div className={`pointer-events-none absolute inset-0 ${theme.glow}`} />
        <div className="pointer-events-none absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:18px_18px]" />
        <div className="pointer-events-none absolute -right-4 -top-4 h-20 w-20 rounded-full bg-white/[0.07] blur-xl" />

        <div className="absolute inset-0 flex flex-col justify-between p-3.5 text-white sm:p-4">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="truncate text-[9px] font-semibold uppercase tracking-[0.16em] text-white/75 sm:text-[10px]">
                {brandName}
              </p>
              <p className={`mt-0.5 text-[8px] font-medium uppercase tracking-widest sm:text-[9px] ${theme.accent}`}>
                {product.currency} · {t.card.tiers[product.tierKey]}
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-white/15 bg-white/10 px-1.5 py-0.5 text-[7px] font-semibold uppercase tracking-wide text-emerald-100 sm:text-[8px]">
              {t.card.virtualBadge}
            </span>
          </div>

          <div>
            <div className="mb-2 flex items-center gap-2.5">
              <div className={`h-6 w-8 shrink-0 rounded-[4px] ${theme.chip} shadow-inner sm:h-7 sm:w-9`}>
                <div className="h-full w-full rounded-[4px] border border-white/20 [background-image:linear-gradient(135deg,rgba(255,255,255,0.3)_25%,transparent_25%,transparent_50%,rgba(255,255,255,0.12)_50%,rgba(255,255,255,0.12)_75%,transparent_75%)] [background-size:5px_5px]" />
              </div>
              <p className="font-mono text-[10px] tracking-[0.2em] text-white/95 sm:text-[11px] sm:tracking-[0.24em]">
                •••• •••• •••• 4289
              </p>
            </div>
            <div className="flex items-end justify-between gap-2">
              <span className="text-[8px] text-white/45 sm:text-[9px]">{t.card.virtualOnly}</span>
              {isMastercard ? (
                <div className="flex items-center gap-1.5">
                  <div className="flex -space-x-1.5">
                    <span className="h-4 w-4 rounded-full bg-red-500/90 sm:h-[18px] sm:w-[18px]" />
                    <span className="h-4 w-4 rounded-full bg-amber-400/90 sm:h-[18px] sm:w-[18px]" />
                  </div>
                  <span className={`text-[9px] font-bold italic sm:text-[10px] ${theme.networkColor}`}>
                    {networkLabel}
                  </span>
                </div>
              ) : (
                <span className={`text-[10px] font-bold tracking-wide sm:text-[11px] ${theme.networkColor}`}>
                  {networkLabel}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
