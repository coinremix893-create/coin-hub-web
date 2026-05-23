"use client";

import type { AssetSymbol } from "@/lib/types/price-feed";
import { useState } from "react";

/** CoinGecko 정적 CDN (심볼 아이콘) */
const COINGECKO_IMG: Record<AssetSymbol, string> = {
  USDT: "https://assets.coingecko.com/coins/images/325/small/Tether.png",
  BTC: "https://assets.coingecko.com/coins/images/1/small/bitcoin.png",
  ETH: "https://assets.coingecko.com/coins/images/279/small/ethereum.png",
  XRP: "https://assets.coingecko.com/coins/images/44/small/xrp-symbol-white-128.png",
  SOL: "https://assets.coingecko.com/coins/images/4128/small/solana.png",
  BNB: "https://assets.coingecko.com/coins/images/825/small/bnb-icon2_2x.png",
  POL: "https://assets.coingecko.com/coins/images/4713/small/polygon.png",
};

const LABEL: Record<AssetSymbol, string> = {
  USDT: "USDT",
  BTC: "BTC",
  ETH: "ETH",
  XRP: "XRP",
  SOL: "SOL",
  BNB: "BNB",
  POL: "POL",
};

export function AssetIcon({ symbol }: { symbol: AssetSymbol }) {
  const src = COINGECKO_IMG[symbol];
  const [bad, setBad] = useState(false);
  return (
    <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-surface-elevated ring-1 ring-line/80">
      {bad ? (
        <span className="text-[9px] font-bold tabular-nums text-muted-2">{symbol.slice(0, 3)}</span>
      ) : (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt=""
          width={28}
          height={28}
          className="h-7 w-7 object-contain"
          loading="lazy"
          onError={() => setBad(true)}
        />
      )}
    </span>
  );
}

export function assetLabel(symbol: AssetSymbol): string {
  return LABEL[symbol];
}
