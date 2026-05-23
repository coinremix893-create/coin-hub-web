"use client";

import { CardMembershipPanel } from "@/components/account/CardMembershipPanel";
import { WalletLinkPanel } from "@/components/account/WalletLinkPanel";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import { signOut, useSession } from "next-auth/react";
import { useState } from "react";

export function AccountDashboard() {
  const t = useTranslation();
  const { data: session } = useSession();
  const [refreshKey, setRefreshKey] = useState(0);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-wide text-foreground/40">
            {t.account.myPage}
          </p>
          <h1 className="mt-1 text-[28px] font-semibold tracking-tight sm:text-[32px]">
            {session?.user?.name || session?.user?.email || t.account.member}
          </h1>
          <p className="mt-1 text-[13px] text-foreground/45">{session?.user?.email}</p>
        </div>
        <button
          type="button"
          onClick={() => void signOut({ callbackUrl: "/kr" })}
          className="vx-btn-secondary h-10 px-4 text-[12px]"
        >
          {t.account.signOut}
        </button>
      </div>

      <WalletLinkPanel key={refreshKey} onUpdated={() => setRefreshKey((k) => k + 1)} />
      <CardMembershipPanel key={`card-${refreshKey}`} />
    </div>
  );
}
