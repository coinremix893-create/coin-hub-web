"use client";

import { SwapForm, parseValidSendAmount } from "@/components/swap/SwapForm";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ScanChainId } from "@/lib/chains";
import type { SwapDirection } from "@/lib/swap/config";
import { fetchSwapQuote, type SwapAsset } from "@/lib/swap/api";
import { buildSwapPageUrl } from "@/lib/swap/urls";
import Link from "next/link";
import { useEffect, useState } from "react";

const MAX_SWAP = 10000;

export function SwapPreview() {
  const t = useTranslation();
  const [chain, setChain] = useState<ScanChainId>("tron");
  const [asset, setAsset] = useState<SwapAsset>("usdt");
  const [amount, setAmount] = useState("100");
  const [direction, setDirection] = useState<SwapDirection>("stable_to_native");
  const [receiveAmount, setReceiveAmount] = useState("0");

  const amountNum = parseValidSendAmount(direction, amount, MAX_SWAP, receiveAmount);

  useEffect(() => {
    const n = parseFloat(amount);
    if (!Number.isFinite(n) || n <= 0) {
      setReceiveAmount("0");
      return;
    }
    let cancelled = false;
    void fetchSwapQuote(chain, n, direction).then((j) => {
      if (cancelled) return;
      setReceiveAmount((j as { receiveAmount?: string }).receiveAmount || "0");
    });
    return () => {
      cancelled = true;
    };
  }, [chain, amount, direction]);

  const swapHref = buildSwapPageUrl({
    chain,
    asset,
    amount: amountNum != null ? String(amountNum) : undefined,
    direction,
  });

  return (
    <SwapForm
      variant="dark"
      maxAmount={MAX_SWAP}
      state={{ chain, asset, amount, receiveAmount, direction }}
      onChainChange={setChain}
      onAssetChange={setAsset}
      onAmountChange={setAmount}
      onDirectionChange={setDirection}
      footer={
        <Link href={swapHref} className="vx-btn-on-dark w-full">
          {t.swap.button}
        </Link>
      }
    />
  );
}
