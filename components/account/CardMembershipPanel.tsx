"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";

type WalletEligibility = {
  walletId: string;
  chain: string;
  address: string;
  eligible: boolean;
  isSwapUser: boolean;
  hasSecurityScanSigned: boolean;
};

export function CardMembershipPanel() {
  const t = useTranslation();
  const [data, setData] = useState<{
    cardEligible: boolean;
    cardApplyReady: boolean;
    wallets: WalletEligibility[];
  } | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/account/eligibility");
    const json = (await res.json().catch(() => ({}))) as {
      cardEligible?: boolean;
      cardApplyReady?: boolean;
      wallets?: WalletEligibility[];
    };
    if (res.ok) {
      setData({
        cardEligible: !!json.cardEligible,
        cardApplyReady: !!json.cardApplyReady,
        wallets: json.wallets || [],
      });
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  return (
    <section className="rounded-3xl border border-foreground/[0.06] bg-foreground/[0.02] p-5 sm:p-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-[16px] font-semibold">{t.account.cardTitle}</h2>
          <p className="mt-1 text-[13px] font-light text-foreground/45">{t.account.cardSubtitle}</p>
        </div>
        {data?.cardApplyReady ? (
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-700">
            {t.account.cardEligible}
          </span>
        ) : (
          <span className="rounded-full bg-foreground/[0.06] px-3 py-1 text-[11px] font-medium text-foreground/45">
            {t.account.cardLocked}
          </span>
        )}
      </div>

      {!data?.cardEligible ? (
        <div className="mt-4 rounded-2xl border border-amber-500/15 bg-amber-500/[0.06] p-4 text-[13px] text-foreground/60">
          {t.account.cardRequirement}
        </div>
      ) : null}

      {data?.wallets?.length ? (
        <ul className="mt-4 space-y-2">
          {data.wallets.map((w) => (
            <li
              key={w.walletId}
              className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-foreground/[0.05] px-3 py-2 text-[12px]"
            >
              <span className="font-mono break-all opacity-70">{w.address}</span>
              <span className={w.eligible ? "text-emerald-600" : "text-foreground/40"}>
                {w.eligible ? t.account.activityOk : t.account.activityNone}
              </span>
            </li>
          ))}
        </ul>
      ) : null}

      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-foreground/[0.06] p-4">
          <p className="text-[12px] font-medium text-foreground/50">{t.account.virtualCard}</p>
          <p className="mt-1 text-[22px] font-semibold tracking-tight">—</p>
          <p className="mt-1 text-[11px] text-foreground/35">{t.card.comingSoon}</p>
        </div>
        <div className="rounded-2xl border border-foreground/[0.06] p-4">
          <p className="text-[12px] font-medium text-foreground/50">{t.account.cardBalance}</p>
          <p className="mt-1 text-[22px] font-semibold tracking-tight">— USDT</p>
          <p className="mt-1 text-[11px] text-foreground/35">{t.account.balanceSoon}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-3">
        <Link
          href="/card"
          className={`vx-btn-primary ${!data?.cardApplyReady ? "pointer-events-none opacity-40" : ""}`}
        >
          {t.account.applyCard}
        </Link>
        <button type="button" disabled className="vx-btn-secondary">
          {t.account.topUpSoon}
        </button>
      </div>
    </section>
  );
}
