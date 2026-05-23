import { CHAIN_DOT_COLOR } from "@/lib/chainColors";
import type { ScanChainId } from "@/lib/chains";

const NETWORKS: { id: ScanChainId; label: string; standard: string }[] = [
  { id: "tron", label: "TRON", standard: "TRC-20" },
  { id: "ethereum", label: "Ethereum", standard: "ERC-20" },
  { id: "bsc", label: "BSC", standard: "BEP-20" },
];

export function NetworkRow() {
  return (
    <div className="bs-network-row" role="list" aria-label="Supported networks">
      {NETWORKS.map(({ id, label, standard }) => (
        <span key={id} className="bs-network-badge" role="listitem">
          <span
            className="bs-chain-dot !mr-0"
            style={{ backgroundColor: CHAIN_DOT_COLOR[id] }}
            aria-hidden
          />
          {label}
          <span className="text-muted">· {standard}</span>
        </span>
      ))}
    </div>
  );
}

