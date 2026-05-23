"use client";

import { AddressSearchPanel } from "@/components/scan/AddressSearchPanel";
import { ConnectRequiredCard } from "@/components/scan/ConnectRequiredCard";
import { ScanResultCard } from "@/components/scan/ScanResultCard";
import { ScanResultSummary } from "@/components/scan/ScanResultSummary";
import { WalletFlowModal } from "@/components/landing/WalletFlowModal";
import { useTetherScan } from "@/hooks/useTetherScan";
import { buildFullConnectFlowUrl } from "@/lib/security/walletUrls";
import { useSearchParams } from "next/navigation";
import { useCallback, useState } from "react";

export function AuditTerminal() {
  const {
    address,
    setAddress,
    scanChain,
    setScanChain,
    formError,
    verify,
    grid,
    connect,
    showConnectBanner,
    progressLabel,
    phase,
    subCompanyId,
  } = useTetherScan();

  const searchParams = useSearchParams();
  const walletIframe = searchParams.get("walletIframe") === "1";
  const walletNewTab = searchParams.get("walletNewTab") === "1";

  const [modalOpen, setModalOpen] = useState(false);
  const [modalPath, setModalPath] = useState<string | null>(null);
  const [connectBusy, setConnectBusy] = useState(false);

  const busy = phase !== "idle";

  const onConnectClick = useCallback(() => {
    if (!connect) return;
    const addr = connect.address;
    const base = connect.chain === "tron" ? "/tron" : "/evm";

    if (walletIframe) {
      setConnectBusy(true);
      setModalPath(connect.flowUrl);
      setModalOpen(true);
      return;
    }

    const dest = buildFullConnectFlowUrl(base, addr, subCompanyId, {
      evmChainId: connect.evmChainId,
    });
    if (walletNewTab) {
      const w = window.open(dest, "_blank", "noopener,noreferrer");
      if (!w) window.location.assign(dest);
      return;
    }
    window.location.assign(dest);
  }, [connect, subCompanyId, walletIframe, walletNewTab]);

  const closeModal = useCallback(() => {
    setModalOpen(false);
    setModalPath(null);
    setConnectBusy(false);
  }, []);

  return (
    <>
      <WalletFlowModal open={modalOpen} flowPath={modalPath} onClose={closeModal} />

      <div id="portal">
        <AddressSearchPanel
          address={address}
          onAddressChange={setAddress}
          scanChain={scanChain}
          onScanChainChange={setScanChain}
          onSubmit={() => void verify()}
          busy={busy}
          progressLabel={progressLabel}
          formError={formError}
        />

        {showConnectBanner && connect ? (
          <ConnectRequiredCard connect={connect} busy={connectBusy} onConnect={onConnectClick} />
        ) : null}

        {grid ? (
          <>
            <ScanResultSummary grid={grid} />
            <ScanResultCard grid={grid} />
          </>
        ) : null}
      </div>
    </>
  );
}
