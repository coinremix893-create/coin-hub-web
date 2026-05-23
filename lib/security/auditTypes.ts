export type ChainKind = "tron" | "evm" | "unknown";

export type AmlDisplay =
  | "flagged"
  | "safe"
  | "unknown"
  | "pending"
  | "no_usdt"
  | "below_min_usdt"
  | "done_neutral";

export type ResultGridState = {
  hash: string;
  chainLabel: string;
  chainKind: ChainKind;
  address: string;
  balanceText: string;
  aml: AmlDisplay;
  amlRiskHint: string;
  authOfficial: boolean | null;
  fakeSummary: string;
  fakeIsRisk: boolean;
  scanMetaLines: string[];
};

export type ConnectBannerState = {
  chain: "tron" | "evm";
  address: string;
  /** `/tron?address=...` 형태 */
  flowUrl: string;
  /** EVM 연결 시 evm_final.html 체인 (1=ETH, 56=BSC) */
  evmChainId?: number;
};
