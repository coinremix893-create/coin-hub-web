"use client";

import { FintechFooter } from "@/components/fintech/FintechFooter";
import { FintechNav } from "@/components/fintech/FintechNav";
import { LocaleProvider } from "@/components/i18n/LocaleProvider";
import { PageHeader } from "@/components/landing/PageHeader";
import { useSyncedLocale } from "@/hooks/useSyncedLocale";

type SubpageLayoutProps = {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  eyebrow?: string;
  width?: "3xl" | "5xl";
  centerHeader?: boolean;
};

const widthClass = {
  "3xl": "max-w-2xl",
  "5xl": "max-w-3xl",
} as const;

export function SubpageLayout({
  children,
  title,
  subtitle,
  eyebrow,
  width = "3xl",
  centerHeader = true,
}: SubpageLayoutProps) {
  const locale = useSyncedLocale();

  return (
    <LocaleProvider locale={locale}>
      <div className="min-h-screen bg-background text-foreground">
        <FintechNav />
        <main className="px-5 pb-16 pt-28 sm:px-8 sm:pt-32">
          <div className={`vx-container ${widthClass[width]}`}>
            {title ? (
              <PageHeader eyebrow={eyebrow} title={title} subtitle={subtitle} center={centerHeader} />
            ) : null}
            {children}
          </div>
        </main>
        <FintechFooter />
      </div>
    </LocaleProvider>
  );
}
