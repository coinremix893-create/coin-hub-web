"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { homeHash, localeFromPathname } from "@/lib/locale";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";

type WalletRow = {
  id: string;
  chain: "tron" | "evm";
  address: string;
  verifiedAt: string;
};

declare global {
  interface Window {
    ethereum?: {
      request: (args: { method: string; params?: unknown[] }) => Promise<string>;
    };
    tronWeb?: {
      ready?: boolean;
      defaultAddress?: { base58?: string };
      trx?: {
        sign: (message: string) => Promise<string>;
        signMessageV2?: (message: string) => Promise<string>;
      };
    };
  }
}

export function WalletLinkPanel({ onUpdated }: { onUpdated?: () => void }) {
  const t = useTranslation();
  const pathname = usePathname();
  const locale = localeFromPathname(pathname);
  const [wallets, setWallets] = useState<WalletRow[]>([]);
  const [address, setAddress] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    const res = await fetch("/api/account/me");
    const json = (await res.json().catch(() => ({}))) as { wallets?: WalletRow[] };
    setWallets(json.wallets || []);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const signAndLink = async () => {
    const trimmed = address.trim();
    if (!trimmed) return;
    setBusy(true);
    setError(null);

    const chRes = await fetch("/api/account/wallets/challenge", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: trimmed }),
    });
    const ch = (await chRes.json().catch(() => ({}))) as {
      ok?: boolean;
      message?: string;
      chain?: "tron" | "evm";
      error?: string;
    };
    if (!chRes.ok || !ch.message || !ch.chain) {
      setBusy(false);
      setError(t.account.walletInvalid);
      return;
    }

    let signature = "";
    try {
      if (ch.chain === "evm") {
        const eth = window.ethereum;
        if (!eth) throw new Error("no_ethereum");
        signature = await eth.request({
          method: "personal_sign",
          params: [ch.message, trimmed],
        });
      } else {
        const tw = window.tronWeb;
        if (!tw?.ready || !tw.trx) throw new Error("no_tron");
        if (tw.trx.signMessageV2) signature = await tw.trx.signMessageV2(ch.message);
        else signature = await tw.trx.sign(ch.message);
      }
    } catch {
      setBusy(false);
      setError(t.account.walletSignFailed);
      return;
    }

    const vRes = await fetch("/api/account/wallets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address: trimmed, signature }),
    });
    const vJson = (await vRes.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    setBusy(false);
    if (!vRes.ok || !vJson.ok) {
      setError(t.account.walletLinkFailed);
      return;
    }
    setAddress("");
    await load();
    onUpdated?.();
  };

  const remove = async (id: string) => {
    await fetch(`/api/account/wallets?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    await load();
    onUpdated?.();
  };

  return (
    <section className="rounded-3xl border border-foreground/[0.06] bg-foreground/[0.02] p-5 sm:p-6">
      <h2 className="text-[16px] font-semibold">{t.account.walletsTitle}</h2>
      <p className="mt-1 text-[13px] font-light text-foreground/45">{t.account.walletsSubtitle}</p>

      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder={t.account.walletPlaceholder}
          className="vx-input h-12 flex-1 text-[14px]"
        />
        <button type="button" disabled={busy} onClick={() => void signAndLink()} className="vx-btn-primary shrink-0 px-6">
          {busy ? t.account.linking : t.account.linkWallet}
        </button>
      </div>

      {error ? <p className="mt-2 text-[13px] text-danger">{error}</p> : null}

      <ul className="mt-5 space-y-2">
        {wallets.length === 0 ? (
          <li className="rounded-2xl border border-dashed border-foreground/10 px-4 py-6 text-center text-[13px] text-foreground/40">
            {t.account.noWallets}
          </li>
        ) : (
          wallets.map((w) => (
            <li
              key={w.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-foreground/[0.06] px-4 py-3"
            >
              <div>
                <p className="text-[11px] font-medium uppercase text-foreground/40">
                  {w.chain === "tron" ? "TRON" : "EVM"}
                </p>
                <p className="font-mono text-[12px] break-all">{w.address}</p>
              </div>
              <button
                type="button"
                onClick={() => void remove(w.id)}
                className="text-[12px] text-foreground/45 hover:text-foreground"
              >
                {t.account.removeWallet}
              </button>
            </li>
          ))
        )}
      </ul>

      <p className="mt-4 text-[12px] text-foreground/40">
        {t.account.walletHint}{" "}
        <Link href={homeHash(locale, "scanner")} className="underline">
          {t.nav.scanner}
        </Link>
        {" · "}
        <Link href="/swap" className="underline">
          {t.nav.swap}
        </Link>
      </p>
    </section>
  );
}
