import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { swapbotCheckWalletPasses } from "@/lib/security/resultParsers";
import { listUserWallets } from "@/lib/auth/store";

async function checkAddressEligibility(address: string) {
  const res = await fetch(
    `${process.env.LEGACY_VERISCAN_ORIGIN?.replace(/\/$/, "") || "http://127.0.0.1:3000"}/api/public/security/check-wallet`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ address }),
    }
  );
  const json = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (!swapbotCheckWalletPasses(res, json)) {
    return { eligible: false, isSwapUser: false, hasSecurityScanSigned: false };
  }
  const isSwapUser = json.isSwapUser === true;
  const hasSecurityScanSigned = json.hasSecurityScanSigned === true;
  return {
    eligible: isSwapUser || hasSecurityScanSigned,
    isSwapUser,
    hasSecurityScanSigned,
  };
}

export async function GET() {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const wallets = await listUserWallets(session.user.id);
  const results = await Promise.all(
    wallets.map(async (w) => ({
      walletId: w.id,
      chain: w.chain,
      address: w.address,
      ...(await checkAddressEligibility(w.address)),
    }))
  );

  const cardEligible = results.some((r) => r.eligible);

  return NextResponse.json({
    ok: true,
    wallets: results,
    cardEligible,
    cardApplyReady: cardEligible && wallets.length > 0,
  });
}
