import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { saveChallenge } from "@/lib/auth/store";
import { buildChallengeMessage, detectChainFromAddress } from "@/lib/auth/wallet-verify";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as { address?: string };
  const address = String(body.address || "").trim();
  const chain = detectChainFromAddress(address);
  if (!chain) {
    return NextResponse.json({ ok: false, error: "invalid_address" }, { status: 400 });
  }

  const nonce = randomBytes(16).toString("hex");
  const message = buildChallengeMessage(address, nonce, chain);
  const challenge = {
    id: `ch_${nonce}`,
    userId: session.user.id,
    chain,
    address,
    message,
    expiresAt: new Date(Date.now() + 10 * 60 * 1000).toISOString(),
  };
  await saveChallenge(challenge);

  return NextResponse.json({
    ok: true,
    chain,
    address,
    message,
    expiresAt: challenge.expiresAt,
  });
}
