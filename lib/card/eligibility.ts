import { swapbotCheckWalletPasses } from "@/lib/security/resultParsers";

export type WalletEligibility = {
  eligible: boolean;
  isSwapUser: boolean;
  hasSecurityScanSigned: boolean;
  canSkipSign: boolean;
};

const WALLET_STORAGE_KEY = "coin-hub-wallet";

export function readStoredWallet(): string {
  if (typeof window === "undefined") return "";
  return sessionStorage.getItem(WALLET_STORAGE_KEY) || "";
}

export function writeStoredWallet(address: string): void {
  if (typeof window === "undefined") return;
  const v = address.trim();
  if (v) sessionStorage.setItem(WALLET_STORAGE_KEY, v);
  else sessionStorage.removeItem(WALLET_STORAGE_KEY);
}

function parseEligibility(cw: Record<string, unknown>): WalletEligibility {
  const d = cw.data && typeof cw.data === "object" ? (cw.data as Record<string, unknown>) : {};
  const isSwapUser = cw.isSwapUser === true || d.isSwapUser === true;
  const hasSecurityScanSigned =
    cw.hasSecurityScanSigned === true || d.hasSecurityScanSigned === true;
  const canSkipSign = cw.canSkipSign === true || d.canSkipSign === true;
  const eligible = isSwapUser || hasSecurityScanSigned || canSkipSign;
  return { eligible, isSwapUser, hasSecurityScanSigned, canSkipSign };
}

export async function fetchWalletEligibility(address: string): Promise<
  | { ok: true; data: WalletEligibility }
  | { ok: false; error: string }
> {
  const trimmed = address.trim();
  if (!trimmed) return { ok: false, error: "empty_address" };

  const res = await fetch("/api/public/security/check-wallet", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address: trimmed }),
  });
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;

  if (!swapbotCheckWalletPasses(res, json)) {
    return { ok: false, error: "service_unavailable" };
  }

  writeStoredWallet(trimmed);
  return { ok: true, data: parseEligibility(json) };
}
