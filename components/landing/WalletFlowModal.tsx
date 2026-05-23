"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { SITE_NAME } from "@/lib/brand";
import { appendEmbedParams } from "@/lib/security/walletUrls";
import { useEffect } from "react";

type Props = {
  open: boolean;
  /** `/tron?address=...` 형태 (상대 경로) */
  flowPath: string | null;
  onClose: () => void;
};

export function WalletFlowModal({ open, flowPath, onClose }: Props) {
  const t = useTranslation();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open || !flowPath) return null;

  const src = appendEmbedParams(flowPath);

  return (
    <div
      className="fixed inset-0 z-[2147482000] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-hidden={false}
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        aria-label={t.walletModal.close}
        onClick={onClose}
      />
      <div className="relative z-10 flex max-h-[min(92vh,880px)] w-full max-w-[520px] flex-col overflow-hidden rounded-2xl border border-foreground/[0.08] bg-background shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-foreground/[0.08] px-4 py-3">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-foreground text-[11px] font-bold text-background">
              {SITE_NAME.slice(0, 1)}
            </span>
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-foreground/45">
                {t.walletModal.eyebrow}
              </p>
              <h2 className="text-base font-semibold text-foreground">{t.walletModal.title}</h2>
            </div>
          </div>
          <button
            type="button"
            className="rounded-lg px-2 py-1 text-2xl leading-none text-foreground/45 transition hover:bg-foreground/[0.06] hover:text-foreground"
            aria-label={t.walletModal.close}
            onClick={onClose}
          >
            ×
          </button>
        </div>
        <iframe
          title={t.walletModal.title}
          src={src}
          className="min-h-[420px] w-full flex-1 border-0 bg-background"
          allow="clipboard-write"
        />
      </div>
    </div>
  );
}
