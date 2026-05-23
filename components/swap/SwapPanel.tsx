"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { LegacySpenderBanner } from "@/components/swap/LegacySpenderBanner";
import { NativeEvmSwap } from "@/components/swap/NativeEvmSwap";
import { SwapForm, parseValidSendAmount } from "@/components/swap/SwapForm";
import type { SwapDirection } from "@/lib/swap/config";
import type { ScanChainId } from "@/lib/chains";
import {
  buildSwapEvmPageUrl,
  buildSwapTronEmbedUrl,
  fetchSwapQuote,
  initEvmWcSwap,
  type SwapAsset,
} from "@/lib/swap/api";
import { appendEmbedParams } from "@/lib/security/walletUrls";
import { useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";

const MAX_SWAP = 10000;

function parseInitialChain(v: string | null): ScanChainId {
  if (v === "ethereum" || v === "bsc" || v === "tron") return v;
  return "tron";
}

function parseInitialAsset(v: string | null): SwapAsset {
  return v === "usdc" ? "usdc" : "usdt";
}

function parseInitialDirection(v: string | null): SwapDirection {
  return v === "native" || v === "native_to_stable" ? "native_to_stable" : "stable_to_native";
}

type Props = {
  variant?: "light" | "dark";
};

export function SwapPanel({ variant = "light" }: Props) {
  const t = useTranslation();
  const searchParams = useSearchParams();

  const [scanChain, setScanChain] = useState<ScanChainId>(() =>
    parseInitialChain(searchParams.get("chain"))
  );
  const [asset, setAsset] = useState<SwapAsset>(() => parseInitialAsset(searchParams.get("asset")));
  const [amount, setAmount] = useState(() => searchParams.get("amount") || "100");
  const [direction, setDirection] = useState<SwapDirection>(() =>
    parseInitialDirection(searchParams.get("direction"))
  );
  const [receiveAmount, setReceiveAmount] = useState("0");
  const [quoteDetail, setQuoteDetail] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [wcLink, setWcLink] = useState<string | null>(null);
  const [wcBusy, setWcBusy] = useState(false);

  const amountNum = parseValidSendAmount(direction, amount, MAX_SWAP, receiveAmount);
  const isNative = direction === "native_to_stable";

  useEffect(() => {
    const n = parseFloat(amount);
    if (!Number.isFinite(n) || n <= 0) {
      setReceiveAmount("0");
      setQuoteDetail(null);
      return;
    }
    let cancelled = false;
    void fetchSwapQuote(scanChain, n, direction).then((j) => {
      if (cancelled) return;
      const recv = (j as { receiveAmount?: string }).receiveAmount;
      const rate = (j as { rate?: string }).rate;
      const fee = (j as { feePercent?: number }).feePercent;
      setReceiveAmount(recv || "0");
      if (recv) {
        const feeText = fee != null ? ` · ${t.swap.fee} ${fee}%` : "";
        setQuoteDetail(`${t.swap.rate} ${rate || "—"}${feeText}`);
      } else {
        setQuoteDetail(null);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [scanChain, amount, direction, t.swap.rate, t.swap.fee]);

  const tronIframeSrc = useMemo(() => {
    if (scanChain !== "tron" || amountNum == null) return null;
    return appendEmbedParams(buildSwapTronEmbedUrl(amountNum, asset, direction));
  }, [scanChain, amountNum, asset, direction]);

  const startEvmWc = useCallback(async () => {
    if (amountNum == null) {
      setError(t.swap.amountRange);
      return;
    }
    setError(null);
    setWcBusy(true);
    setWcLink(null);
    const out = await initEvmWcSwap(scanChain, amountNum, asset);
    setWcBusy(false);
    if (out.trustWcDeepLink) {
      setWcLink(out.trustWcDeepLink);
      return;
    }
    setError(out.message || out.error || t.swap.connectError);
  }, [scanChain, amountNum, asset, t.swap.amountRange, t.swap.connectError]);

  return (
    <div className="space-y-6">
      <LegacySpenderBanner />

      <SwapForm
        variant={variant}
        maxAmount={MAX_SWAP}
        state={{ chain: scanChain, asset, amount, receiveAmount, direction }}
        onChainChange={setScanChain}
        onAssetChange={setAsset}
        onAmountChange={setAmount}
        onDirectionChange={setDirection}
        quoteLabel={quoteDetail}
        footer={
          <>
            {!isNative && scanChain !== "tron" ? (
              <button
                type="button"
                disabled={amountNum == null || wcBusy}
                onClick={() => void startEvmWc()}
                className="vx-btn-primary w-full"
              >
                {wcBusy ? t.connect.connecting : t.connect.button}
              </button>
            ) : null}

            {isNative && scanChain !== "tron" && amountNum != null ? (
              <NativeEvmSwap chain={scanChain} asset={asset} amountNative={amountNum} variant={variant} />
            ) : null}

            {error ? (
              <p
                className="rounded-2xl border border-danger/20 bg-danger/10 px-4 py-3 text-[13px] text-danger"
                role="alert"
              >
                {error}
              </p>
            ) : null}

            {scanChain === "tron" && tronIframeSrc ? (
              <div className="overflow-hidden rounded-2xl border border-foreground/[0.06]">
                <iframe
                  title="TRON swap"
                  src={tronIframeSrc}
                  className="h-[min(420px,70vh)] w-full border-0 bg-white"
                  allow="clipboard-write"
                />
              </div>
            ) : null}

            {!isNative && scanChain !== "tron" ? (
              <div className="flex flex-wrap gap-4 text-[13px]">
                {wcLink ? (
                  <a
                    href={wcLink}
                    className="font-medium text-foreground underline underline-offset-2"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {t.swap.openTrust}
                  </a>
                ) : null}
                <a
                  href={buildSwapEvmPageUrl(scanChain)}
                  className="font-medium text-foreground/50 hover:text-foreground"
                >
                  {t.swap.fullScreen}
                </a>
              </div>
            ) : null}
          </>
        }
      />
    </div>
  );
}
