"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { useWalletEligibility } from "@/hooks/useWalletEligibility";
import { homeHash, localeFromPathname } from "@/lib/locale";
import Link from "next/link";
import { useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

type Props = {
  compact?: boolean;
  autoCheck?: boolean;
  hook?: ReturnType<typeof useWalletEligibility>;
};

export function CardEligibilityGate({ compact, autoCheck, hook: externalHook }: Props) {
  const t = useTranslation();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const internal = useWalletEligibility();
  const { wallet, setWallet, eligibility, busy, error, check, eligible, checked } =
    externalHook ?? internal;
  const { data: session } = useSession();

  useEffect(() => {
    if (autoCheck && wallet.trim()) void check(wallet);
  }, [autoCheck, wallet, check]);

  const boxClass = compact
    ? "rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] p-4 sm:p-5"
    : "rounded-3xl border border-foreground/[0.06] bg-gradient-to-br from-foreground/[0.02] to-foreground/[0.04] p-5 sm:p-6";

  return (
    <div className={boxClass}>
      {!session?.user ? (
        <div className="mb-4 rounded-2xl border border-foreground/[0.08] bg-foreground/[0.03] p-4">
          <p className="text-[13px] font-medium text-foreground/75">{t.card.eligibility.loginPrompt}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href="/login?callbackUrl=/account" className="vx-btn-primary h-10 px-4 text-[12px]">
              {t.account.signIn}
            </Link>
            <Link href="/signup" className="vx-btn-secondary h-10 px-4 text-[12px]">
              {t.account.signUp}
            </Link>
          </div>
        </div>
      ) : (
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/15 bg-emerald-500/[0.06] px-4 py-3">
          <p className="text-[13px] text-foreground/70">{t.card.eligibility.accountLinkedHint}</p>
          <Link href="/account" className="text-[12px] font-medium underline underline-offset-2">
            {t.account.myPage} →
          </Link>
        </div>
      )}

      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-foreground/40">
            {t.card.eligibility.label}
          </p>
          <p className="mt-1 text-[14px] font-medium text-foreground/80">{t.card.eligibility.title}</p>
          {!compact ? (
            <p className="mt-1 max-w-xl text-[13px] font-light text-foreground/45">
              {t.card.eligibility.subtitle}
            </p>
          ) : null}
        </div>
        {eligible ? (
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-[11px] font-medium text-emerald-700">
            {t.card.eligibility.eligibleBadge}
          </span>
        ) : null}
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          placeholder={t.card.eligibility.walletPlaceholder}
          className="vx-input h-12 flex-1 text-[14px]"
        />
        <button
          type="button"
          disabled={busy}
          onClick={() => void check()}
          className="vx-btn-primary shrink-0 px-6"
        >
          {busy ? t.card.eligibility.checking : t.card.eligibility.check}
        </button>
      </div>

      {checked && !eligible && !busy ? (
        <div className="mt-4 rounded-2xl border border-amber-500/15 bg-amber-500/[0.06] p-4">
          <p className="text-[13px] font-medium text-foreground/75">{t.card.eligibility.lockedTitle}</p>
          <p className="mt-1 text-[12px] font-light leading-relaxed text-foreground/45">
            {t.card.eligibility.lockedBody}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Link href={homeHash(locale, "scanner")} className="vx-btn-secondary h-10 px-4 text-[12px]">
              {t.card.eligibility.ctaScan}
            </Link>
            <Link href="/swap" className="vx-btn-secondary h-10 px-4 text-[12px]">
              {t.card.eligibility.ctaSwap}
            </Link>
          </div>
        </div>
      ) : null}

      {eligible && eligibility ? (
        <p className="mt-3 text-[12px] text-foreground/40">
          {eligibility.isSwapUser && eligibility.hasSecurityScanSigned
            ? t.card.eligibility.reasonBoth
            : eligibility.isSwapUser
              ? t.card.eligibility.reasonSwap
              : t.card.eligibility.reasonScan}
        </p>
      ) : null}

      {error === "service_unavailable" ? (
        <p className="mt-3 text-[12px] text-danger">{t.card.eligibility.serviceError}</p>
      ) : null}
    </div>
  );
}
