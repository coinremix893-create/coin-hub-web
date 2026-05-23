"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { signIn, useSession } from "next-auth/react";
import Link from "next/link";

export function NavAccountLink() {
  const t = useTranslation();
  const { data: session, status } = useSession();

  if (status === "loading") {
    return <span className="hidden text-[12px] text-foreground/25 sm:inline">…</span>;
  }

  if (session?.user) {
    return (
      <Link
        href="/account"
        className="hidden rounded-full border border-foreground/10 px-3 py-1.5 text-[12px] font-medium text-foreground/70 transition-colors hover:border-foreground/20 hover:text-foreground sm:inline-flex"
      >
        {t.account.myPage}
      </Link>
    );
  }

  return (
    <button
      type="button"
      onClick={() => void signIn(undefined, { callbackUrl: "/account" })}
      className="hidden rounded-full border border-foreground/10 px-3 py-1.5 text-[12px] font-medium text-foreground/70 transition-colors hover:border-foreground/20 hover:text-foreground sm:inline-flex"
    >
      {t.account.signIn}
    </button>
  );
}
