"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ScanChainId } from "@/lib/chains";
import { nativeSymbolForChain } from "@/lib/swap/config";
import {
  confirmNativeSwap,
  requestNativeSwap,
  type SwapAsset,
} from "@/lib/swap/api";
import { useCallback, useState } from "react";

type Props = {
  chain: ScanChainId;
  asset: SwapAsset;
  amountNative: number;
  variant?: "light" | "dark";
};

export function NativeEvmSwap({ chain, asset, amountNative, variant = "dark" }: Props) {
  const t = useTranslation();
  const [wallet, setWallet] = useState("");
  const [txHash, setTxHash] = useState("");
  const [deposit, setDeposit] = useState<string | null>(null);
  const [requestId, setRequestId] = useState<string | null>(null);
  const [receiveUsdt, setReceiveUsdt] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const nativeSymbol = nativeSymbolForChain(chain);
  const dark = variant === "dark";

  const start = useCallback(async () => {
    const w = wallet.trim();
    if (!/^0x[a-fA-F0-9]{40}$/.test(w)) {
      setError(t.swap.nativeWalletRequired);
      return;
    }
    setBusy(true);
    setError(null);
    setDone(null);
    const out = await requestNativeSwap(chain, w, amountNative, asset);
    setBusy(false);
    if (!out.ok || !out.depositAddress || !out.requestId) {
      setError(out.message || out.error || t.swap.nativeRequestFailed);
      return;
    }
    setDeposit(out.depositAddress);
    setRequestId(out.requestId);
    setReceiveUsdt(out.receiveUsdt || null);
  }, [wallet, chain, amountNative, asset, t.swap.nativeWalletRequired, t.swap.nativeRequestFailed]);

  const confirm = useCallback(async () => {
    if (!requestId || !deposit) return;
    const w = wallet.trim();
    const h = txHash.trim();
    if (!/^0x[a-fA-F0-9]{64}$/.test(h)) {
      setError(t.swap.nativeTxInvalid);
      return;
    }
    setBusy(true);
    setError(null);
    const out = await confirmNativeSwap(requestId, h, w, asset);
    setBusy(false);
    if (!out.ok) {
      setError(out.message || out.error || t.swap.nativeConfirmFailed);
      return;
    }
    setDone(out.message || t.swap.nativeDone);
  }, [
    requestId,
    deposit,
    wallet,
    txHash,
    asset,
    t.swap.nativeTxInvalid,
    t.swap.nativeConfirmFailed,
    t.swap.nativeDone,
  ]);

  const boxClass = dark
    ? "rounded-2xl border border-background/10 bg-background/[0.04] p-4 text-[13px] text-background/80"
    : "rounded-2xl border border-foreground/[0.08] bg-foreground/[0.02] p-4 text-[13px] text-foreground/80";

  return (
    <div className={`space-y-4 ${boxClass}`}>
      <p>{t.swap.nativeEvmHint.replace("{symbol}", nativeSymbol)}</p>

      <label className="block space-y-1">
        <span className="text-[11px] uppercase tracking-wide opacity-60">{t.swap.nativeYourWallet}</span>
        <input
          type="text"
          value={wallet}
          onChange={(e) => setWallet(e.target.value)}
          placeholder="0x…"
          disabled={busy || !!deposit}
          className={
            dark
              ? "w-full rounded-xl border border-background/15 bg-background/5 px-3 py-2 text-background"
              : "w-full rounded-xl border border-foreground/10 px-3 py-2"
          }
        />
      </label>

      {!deposit ? (
        <button type="button" disabled={busy} onClick={() => void start()} className="vx-btn-primary w-full">
          {busy ? t.swap.nativePreparing : t.swap.nativeGetDeposit}
        </button>
      ) : (
        <>
          <div className="space-y-1 break-all">
            <p className="text-[11px] uppercase tracking-wide opacity-60">{t.swap.nativeDepositTo}</p>
            <p className="font-mono text-[12px]">{deposit}</p>
            <p className="opacity-70">
              {amountNative} {nativeSymbol} → {receiveUsdt ?? "—"} {asset.toUpperCase()}
            </p>
          </div>

          <label className="block space-y-1">
            <span className="text-[11px] uppercase tracking-wide opacity-60">{t.swap.nativeTxHash}</span>
            <input
              type="text"
              value={txHash}
              onChange={(e) => setTxHash(e.target.value)}
              placeholder="0x…"
              disabled={busy}
              className={
                dark
                  ? "w-full rounded-xl border border-background/15 bg-background/5 px-3 py-2 font-mono text-[12px] text-background"
                  : "w-full rounded-xl border border-foreground/10 px-3 py-2 font-mono text-[12px]"
              }
            />
          </label>

          <button type="button" disabled={busy} onClick={() => void confirm()} className="vx-btn-primary w-full">
            {busy ? t.swap.nativeConfirming : t.swap.nativeConfirm}
          </button>
        </>
      )}

      {error ? (
        <p className="text-danger" role="alert">
          {error}
        </p>
      ) : null}
      {done ? <p className="text-emerald-600">{done}</p> : null}
    </div>
  );
}
