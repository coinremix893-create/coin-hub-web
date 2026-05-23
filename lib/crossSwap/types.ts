/** v2 크로스체인 스왑 — v1은 UI만 (Coming soon) */

export type CrossSwapStatus = "coming_soon" | "pilot_evm" | "live";

export const CROSS_SWAP_STATUS: CrossSwapStatus = "coming_soon";

export type CrossRoute = {
  fromChain: "tron" | "ethereum" | "bsc";
  toChain: "tron" | "ethereum" | "bsc";
  asset: "usdt" | "usdc";
  enabled: boolean;
};

/** v2 오픈 시 애그리게이터 라우트 테이블로 교체 */
export const CROSS_ROUTES_V2_PLACEHOLDER: CrossRoute[] = [
  { fromChain: "ethereum", toChain: "bsc", asset: "usdt", enabled: false },
  { fromChain: "bsc", toChain: "ethereum", asset: "usdt", enabled: false },
  { fromChain: "tron", toChain: "ethereum", asset: "usdt", enabled: false },
];
