"use client";

import { ChainSelector } from "@/components/scan/ChainSelector";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ScanChainId } from "@/lib/chains";

type Props = {
  address: string;
  onAddressChange: (v: string) => void;
  scanChain: ScanChainId;
  onScanChainChange: (id: ScanChainId) => void;
  onSubmit: () => void;
  busy: boolean;
  progressLabel: string;
  formError: string | null;
};

export function AddressSearchPanel({
  address,
  onAddressChange,
  scanChain,
  onScanChainChange,
  onSubmit,
  busy,
  progressLabel,
  formError,
}: Props) {
  const t = useTranslation();
  const placeholder = scanChain === "tron" ? t.scanner.placeholderTron : t.scanner.placeholderEvm;

  return (
    <section
      aria-label="Address search"
      className="space-y-6 rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] p-5 sm:p-6"
    >
      <ChainSelector value={scanChain} onChange={onScanChainChange} disabled={busy} />

      <div className="relative">
        <input
          id="scan-wallet-input"
          type="text"
          className="vx-input"
          placeholder={placeholder}
          value={address}
          onChange={(e) => onAddressChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") onSubmit();
          }}
          disabled={busy}
          autoComplete="off"
          spellCheck={false}
        />
        {busy ? (
          <div
            className="pointer-events-none absolute inset-y-0 right-4 flex items-center"
            aria-hidden
          >
            <span className="h-4 w-4 animate-spin rounded-full border-2 border-foreground/15 border-t-foreground/60" />
          </div>
        ) : null}
      </div>

      <button
        type="button"
        className="vx-btn-primary w-full sm:w-auto"
        onClick={onSubmit}
        disabled={!address.trim() || busy}
      >
        {busy ? progressLabel || t.scanner.scanning : t.scanner.button}
      </button>

      <p className="text-[12px] font-light text-foreground/35">{t.scanner.minBalance}</p>

      {formError ? (
        <p
          className="rounded-2xl border border-danger/20 bg-danger/10 px-4 py-3 text-[13px] text-danger"
          role="alert"
        >
          {formError}
        </p>
      ) : null}
    </section>
  );
}
