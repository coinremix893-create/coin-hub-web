"use client";

import { fetchLegacySpenders } from "@/lib/swap/api";
import { useEffect, useState } from "react";

export function LegacySpenderBanner() {
  const [spenders, setSpenders] = useState<{ chain: string; address: string }[]>([]);

  useEffect(() => {
    void fetchLegacySpenders().then(setSpenders);
  }, []);

  if (!spenders.length) return null;

  return (
    <div className="rounded-2xl border border-amber-500/20 bg-amber-500/10 px-4 py-3 text-[13px] text-amber-900">
      <p className="font-semibold">Spender contract updated</p>
      <p className="mt-1 font-light leading-relaxed">
        If you approved the old EOA, please <strong>approve again</strong> for the new smart contract.
      </p>
    </div>
  );
}
