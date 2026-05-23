import { auth } from "@/auth";
import { NextResponse } from "next/server";
import { addUserWallet, consumeChallenge } from "@/lib/auth/store";
import {
  detectChainFromAddress,
  verifyEvmSignature,
  verifyTronSignature,
} from "@/lib/auth/wallet-verify";

export async function POST(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const body = (await req.json().catch(() => ({}))) as {
    address?: string;
    signature?: string;
  };
  const address = String(body.address || "").trim();
  const signature = String(body.signature || "").trim();
  const chain = detectChainFromAddress(address);

  if (!chain || !signature) {
    return NextResponse.json({ ok: false, error: "invalid_payload" }, { status: 400 });
  }

  const challenge = await consumeChallenge(session.user.id, address);
  if (!challenge || challenge.message.length < 10) {
    return NextResponse.json({ ok: false, error: "challenge_expired" }, { status: 400 });
  }

  const valid =
    chain === "evm"
      ? verifyEvmSignature(challenge.message, signature, address)
      : verifyTronSignature(challenge.message, signature, address);

  if (!valid) {
    return NextResponse.json({ ok: false, error: "signature_invalid" }, { status: 400 });
  }

  const wallet = await addUserWallet({
    userId: session.user.id,
    chain,
    address,
  });

  return NextResponse.json({ ok: true, wallet });
}

export async function DELETE(req: Request) {
  const session = await auth();
  if (!session?.user?.id) {
    return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const walletId = searchParams.get("id");
  if (!walletId) {
    return NextResponse.json({ ok: false, error: "missing_id" }, { status: 400 });
  }

  const { removeUserWallet } = await import("@/lib/auth/store");
  const removed = await removeUserWallet(session.user.id, walletId);
  if (!removed) {
    return NextResponse.json({ ok: false, error: "not_found" }, { status: 404 });
  }

  return NextResponse.json({ ok: true });
}
