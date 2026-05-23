"use client";

import { BnbIcon, EthIcon, TronIcon } from "@/components/fintech/chain-icons";
import { useTranslation } from "@/components/i18n/LocaleProvider";

const CHAINS = [
  { key: "tron" as const, symbol: "TRX", Icon: TronIcon, color: "from-[#FF0013]/8 to-transparent" },
  { key: "ethereum" as const, symbol: "ETH", Icon: EthIcon, color: "from-[#627EEA]/10 to-transparent" },
  { key: "bnb" as const, symbol: "BNB", Icon: BnbIcon, color: "from-[#F3BA2F]/10 to-transparent" },
] as const;

export function GaslessTransferSection() {
  const t = useTranslation();

  return (
    <section id="gasless" className="scroll-mt-24 px-5 py-16 sm:px-8 sm:py-24">
      <div className="vx-container">
        <div className="mb-10 sm:mb-14">
          <p className="vx-label-amber">{t.gasless.label}</p>
          <h2 className="vx-heading">{t.gasless.title}</h2>
          <p className="vx-body mt-2 max-w-2xl">{t.gasless.subtitle}</p>
        </div>

        <div className="mb-8 grid gap-3 sm:grid-cols-3">
          {(["instant", "sponsored", "multichain"] as const).map((key) => (
            <div
              key={key}
              className="rounded-2xl border border-foreground/[0.05] bg-foreground/[0.02] px-4 py-4"
            >
              <p className="text-[13px] font-semibold">{t.gasless.features[key].title}</p>
              <p className="mt-1 text-[12px] font-light text-foreground/45">
                {t.gasless.features[key].body}
              </p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {CHAINS.map(({ key, symbol, color, Icon }) => (
            <div
              key={key}
              className={`relative rounded-2xl border border-foreground/[0.05] bg-gradient-to-br p-5 sm:rounded-3xl sm:p-6 ${color}`}
            >
              <span className="absolute right-4 top-4 rounded-full bg-foreground/[0.06] px-2.5 py-1 text-[10px] font-medium text-foreground/45">
                {t.gasless.comingSoon}
              </span>
              <div className="mb-3">
                <Icon />
              </div>
              <p className="text-[14px] font-semibold sm:text-[15px]">{t.chains[key]}</p>
              <p className="text-[12px] font-medium text-foreground/50">{symbol} · USDT</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
