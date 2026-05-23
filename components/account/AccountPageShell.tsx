"use client";

import { AccountDashboard } from "@/components/account/AccountDashboard";
import { AuthProvider } from "@/components/auth/AuthProvider";
import { FintechFooter } from "@/components/fintech/FintechFooter";
import { FintechNav } from "@/components/fintech/FintechNav";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { useSyncedLocale } from "@/hooks/useSyncedLocale";

export function AccountPageShell() {
  const locale = useSyncedLocale();

  return (
    <AuthProvider>
      <LocaleProvider locale={locale}>
        <div className="min-h-screen bg-background text-foreground">
          <FintechNav />
          <main className="px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
            <div className="vx-container max-w-3xl">
              <AccountDashboard />
            </div>
          </main>
          <FintechFooter />
        </div>
      </LocaleProvider>
    </AuthProvider>
  );
}
