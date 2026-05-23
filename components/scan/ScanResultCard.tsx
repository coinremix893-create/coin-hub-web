"use client";

import { RiskBadge } from "@/components/scan/RiskBadge";
import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ResultGridState } from "@/lib/security/auditTypes";

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <tr className="border-b border-foreground/[0.06] last:border-0">
      <th className="w-[36%] py-3.5 pr-3 text-left align-top text-[12px] font-medium text-foreground/45">
        {label}
      </th>
      <td className="break-all py-3.5 text-[14px] text-foreground">{children}</td>
    </tr>
  );
}

export function ScanResultCard({ grid }: { grid: ResultGridState }) {
  const t = useTranslation();

  return (
    <section className="mt-6 rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02] p-4 sm:p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-[13px] font-semibold">{t.scanResult.title}</h3>
        <RiskBadge row={grid} />
      </div>

      <table className="w-full min-w-0">
        <tbody>
          <Row label={t.scanResult.network}>
            <span className="font-medium">{grid.chainLabel}</span>
          </Row>
          <Row label={t.scanResult.address}>
            <code className="font-mono text-xs text-foreground/70">{grid.address}</code>
          </Row>
          <Row label={t.scanResult.balance}>
            <span className="font-semibold tabular-nums">{grid.balanceText}</span>
          </Row>
          <Row label={t.scanResult.authenticity}>
            {grid.authOfficial === true ? (
              <span className="font-medium text-emerald-600">{t.scanResult.verified}</span>
            ) : (
              <span className="text-foreground/45">{t.scanResult.unverified}</span>
            )}
          </Row>
          <Row label={t.scanResult.counterfeit}>
            <span className={grid.fakeIsRisk ? "font-medium text-danger" : "text-foreground/55"}>
              {grid.fakeSummary}
            </span>
          </Row>
          {grid.scanMetaLines.length > 0 ? (
            <Row label={t.scanResult.summary}>
              <span className="whitespace-pre-wrap text-[13px] leading-relaxed text-foreground/55">
                {grid.scanMetaLines.join("\n")}
              </span>
            </Row>
          ) : null}
        </tbody>
      </table>

      <p className="mt-3 font-mono text-[10px] text-foreground/30">
        ref {grid.hash.slice(0, 10)}…{grid.hash.slice(-6)}
      </p>
    </section>
  );
}
