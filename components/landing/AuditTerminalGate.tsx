"use client";

import { AuditTerminal } from "@/components/landing/AuditTerminal";
import { Suspense } from "react";

function Fallback() {
  return (
    <div className="flex h-32 items-center justify-center rounded-2xl border border-foreground/[0.06] bg-foreground/[0.02]">
      <span className="text-[13px] text-foreground/35">Loading…</span>
    </div>
  );
}

export function AuditTerminalGate() {
  return (
    <Suspense fallback={<Fallback />}>
      <AuditTerminal />
    </Suspense>
  );
}
