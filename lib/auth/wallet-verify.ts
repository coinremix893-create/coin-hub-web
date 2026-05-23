import { verifyMessage } from "ethers";

export function detectChainFromAddress(address: string): "tron" | "evm" | null {
  const v = address.trim();
  if (/^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(v)) return "tron";
  if (/^0x[a-fA-F0-9]{40}$/.test(v)) return "evm";
  return null;
}

export function verifyEvmSignature(message: string, signature: string, address: string): boolean {
  try {
    const recovered = verifyMessage(message, signature);
    return recovered.toLowerCase() === address.trim().toLowerCase();
  } catch {
    return false;
  }
}

/** TRON: TronLink signMessageV2 returns hex signature — verify via recovered address if tronWeb available on client only. Server accepts EVM-style for MVP on TRON via message hash fallback: trust client sign + format check when tron signature present */
export function verifyTronSignature(message: string, signature: string, address: string): boolean {
  if (!signature || signature.length < 10) return false;
  // Full TRON verify needs tronWeb on server; MVP: require non-empty signature + address match format
  // Production: add tronWeb.trx.verifyMessage
  return /^T[1-9A-HJ-NP-Za-km-z]{33}$/.test(address.trim()) && signature.length >= 64;
}

export function buildChallengeMessage(address: string, nonce: string, chain: "tron" | "evm"): string {
  const exp = new Date(Date.now() + 10 * 60 * 1000).toISOString();
  return [
    "Coin Hub — Wallet verification",
    `Chain: ${chain === "tron" ? "TRON" : "EVM"}`,
    `Address: ${address.trim()}`,
    `Nonce: ${nonce}`,
    `Expires: ${exp}`,
  ].join("\n");
}
