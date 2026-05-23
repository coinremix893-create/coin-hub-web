"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import type { ConnectBannerState } from "@/lib/security/auditTypes";

type Props = {
  connect: ConnectBannerState;
  busy: boolean;
  onConnect: () => void;
};

export function ConnectRequiredCard({ connect, busy, onConnect }: Props) {
  const t = useTranslation();
  const chainLabel = connect.chain === "tron" ? "TRON" : "EVM";
  const body = t.connect.body.replace("{chain}", chainLabel);

  return (
    <section className="mt-6 rounded-2xl border border-foreground/[0.08] bg-foreground/[0.03] p-5">
      <h3 className="text-[13px] font-semibold">{t.connect.title}</h3>
      <p className="mt-2 text-[14px] font-light leading-relaxed text-foreground/45">{body}</p>
      <button type="button" className="vx-btn-primary mt-5" disabled={busy} onClick={onConnect}>
        {busy ? t.connect.connecting : t.connect.button}
      </button>
    </section>
  );
}
