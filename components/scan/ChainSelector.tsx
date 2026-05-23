"use client";

import { BnbIcon, EthIcon, TronIcon } from "@/components/fintech/chain-icons";
import type { ScanChainId } from "@/lib/chains";
import { SCAN_CHAINS } from "@/lib/chains";
import type { ComponentType } from "react";

const CHAIN_ICONS: Record<ScanChainId, ComponentType<{ className?: string }>> = {
  tron: TronIcon,
  ethereum: EthIcon,
  bsc: BnbIcon,
};

type Props = {
  value: ScanChainId;
  onChange: (id: ScanChainId) => void;
  disabled?: boolean;
};

export function ChainSelector({ value, onChange, disabled }: Props) {
  return (
    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Select network">
      {SCAN_CHAINS.map((c) => {
        const active = value === c.id;
        const Icon = CHAIN_ICONS[c.id];
        return (
          <button
            key={c.id}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={disabled}
            onClick={() => onChange(c.id)}
            className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[12px] font-medium transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500/40 ${
              active
                ? "border-foreground/20 bg-foreground text-background"
                : "border-foreground/[0.08] bg-foreground/[0.02] text-foreground/50 hover:border-foreground/15 hover:text-foreground"
            }`}
          >
            <Icon className="h-4 w-4" />
            {c.label}
          </button>
        );
      })}
    </div>
  );
}
