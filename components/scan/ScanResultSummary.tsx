"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ResultGridState } from "@/lib/security/auditTypes";

function resolveStatus(grid: ResultGridState): "clean" | "flagged" | "caution" {
  if (grid.aml === "flagged" || grid.fakeIsRisk) return "flagged";
  if (grid.aml === "safe") return "clean";
  if (grid.aml === "unknown" || grid.aml === "pending" || grid.aml === "below_min_usdt") {
    return "caution";
  }
  if (grid.aml === "no_usdt") return "caution";
  const ok = Boolean(grid.amlRiskHint && grid.balanceText !== "—");
  return ok ? "clean" : "flagged";
}

export function ScanResultSummary({ grid }: { grid: ResultGridState }) {
  const t = useTranslation();
  const status = resolveStatus(grid);

  const pill =
    status === "clean"
      ? "bg-emerald-500/10 text-emerald-600"
      : status === "flagged"
        ? "bg-red-500/10 text-red-600"
        : "bg-foreground/[0.06] text-foreground/55";

  const dot =
    status === "clean" ? "bg-emerald-500" : status === "flagged" ? "bg-red-500" : "bg-foreground/30";

  const label =
    status === "clean" ? t.scanner.clean : status === "flagged" ? t.scanner.flagged : t.risk.limited;

  const desc =
    status === "clean"
      ? t.scanner.cleanDesc
      : status === "flagged"
        ? t.scanner.flaggedDesc
        : t.scanResult.cautionDesc;

  return (
    <div className="mb-4">
      <div className={`inline-flex items-center gap-2 rounded-full px-4 py-2 ${pill}`}>
        <span className={`h-1.5 w-1.5 rounded-full ${dot}`} />
        <span className="text-[13px] font-medium">{label}</span>
      </div>
      <p className="mt-3 text-[13px] font-light text-foreground/40">{desc}</p>
    </div>
  );
}
