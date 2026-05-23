"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ResultGridState } from "@/lib/security/auditTypes";

function Pill({ children, className }: { children: React.ReactNode; className: string }) {
  return (
    <span className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] font-medium ${className}`}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${className.includes("emerald") ? "bg-emerald-500" : className.includes("red") ? "bg-red-500" : "bg-foreground/30"}`}
      />
      {children}
    </span>
  );
}

export function RiskBadge({ row }: { row: ResultGridState }) {
  const t = useTranslation();

  if (row.aml === "flagged") {
    return <Pill className="bg-red-500/10 text-red-600">{t.risk.flagged}</Pill>;
  }
  if (row.aml === "safe") {
    return <Pill className="bg-emerald-500/10 text-emerald-600">{t.risk.clear}</Pill>;
  }
  if (row.aml === "unknown") {
    return <Pill className="bg-foreground/[0.06] text-foreground/55">{t.risk.limited}</Pill>;
  }
  if (row.aml === "pending") {
    return <Pill className="bg-foreground/[0.06] text-foreground/55">{t.risk.connectRequired}</Pill>;
  }
  if (row.aml === "no_usdt") {
    return <Pill className="bg-foreground/[0.06] text-foreground/55">{t.risk.noUsdt}</Pill>;
  }
  if (row.aml === "below_min_usdt") {
    return <Pill className="bg-foreground/[0.06] text-foreground/55">{t.risk.belowMin}</Pill>;
  }
  const ok = row.amlRiskHint && row.balanceText !== "—";
  return (
    <Pill className={ok ? "bg-emerald-500/10 text-emerald-600" : "bg-red-500/10 text-red-600"}>
      {row.amlRiskHint || t.scanner.clean}
    </Pill>
  );
}
