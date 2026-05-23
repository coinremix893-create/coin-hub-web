/** UI·스캔 API에서 쓰는 체인 선택 (v1) */
export type ScanChainId = "tron" | "ethereum" | "bsc";

export const SCAN_CHAINS: { id: ScanChainId; label: string; hint: string }[] = [
  { id: "tron", label: "TRON", hint: "TRC-20 USDT" },
  { id: "ethereum", label: "Ethereum", hint: "ERC-20 USDT" },
  { id: "bsc", label: "BSC", hint: "BEP-20 USDT" },
];

export function scanChainToEvmChainId(scanChain: ScanChainId): number {
  return scanChain === "bsc" ? 56 : 1;
}

export function scanChainToSecurityApi(scanChain: ScanChainId): string {
  if (scanChain === "tron") return "tron";
  if (scanChain === "bsc") return "evm";
  return "ethereum";
}
