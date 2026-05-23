import type { ScanChainId } from "@/lib/chains";
import { scanChainToEvmChainId } from "@/lib/chains";

export type DetectedChain = {
  chain: "tron" | "evm" | null;
  chainId: number | null;
};

export function detectChainByAddress(address: string): DetectedChain {
  const a = String(address || "").trim();
  if (/^T[1-9A-HJ-NP-Za-km-z]{25,45}$/.test(a)) return { chain: "tron", chainId: null };
  if (/^0x[a-fA-F0-9]{40}$/.test(a)) return { chain: "evm", chainId: 1 };
  return { chain: null, chainId: null };
}

/** 주소 형식 + 사용자 선택 체인을 맞춤 (0x는 ETH/BSC 선택 반영) */
export function resolveDetectedChain(
  address: string,
  scanChain: ScanChainId
): { detected: DetectedChain; error?: string } {
  const raw = detectChainByAddress(address);
  if (!raw.chain) {
    return { detected: raw, error: "Invalid address format." };
  }
  if (raw.chain === "tron") {
    if (scanChain !== "tron") {
      return { detected: raw, error: "This is a TRON address. Select TRON as the network." };
    }
    return { detected: raw };
  }
  if (scanChain === "tron") {
    return { detected: raw, error: "This is an EVM address. Select Ethereum or BSC." };
  }
  return {
    detected: { chain: "evm", chainId: scanChainToEvmChainId(scanChain) },
  };
}

export function mapChainToSecurityApi(detected: DetectedChain): string {
  if (detected.chain === "tron") return "tron";
  if (detected.chain === "evm") {
    const id = detected.chainId != null ? Number(detected.chainId) : 1;
    if (id === 56) return "evm";
    return "ethereum";
  }
  return "ethereum";
}
