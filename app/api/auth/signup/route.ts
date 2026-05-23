import { NextResponse } from "next/server";
import { findUserByEmail, createUser } from "@/lib/auth/store";
import { hashPassword } from "@/lib/auth/password";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => ({}))) as {
    email?: string;
    password?: string;
    name?: string;
  };
  const email = String(body.email || "").trim().toLowerCase();
  const password = String(body.password || "");
  const name = String(body.name || "").trim();

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "invalid_email" }, { status: 400 });
  }
  if (password.length < 8) {
    return NextResponse.json({ ok: false, error: "password_too_short" }, { status: 400 });
  }

  const existing = await findUserByEmail(email);
  if (existing) {
    return NextResponse.json({ ok: false, error: "email_exists" }, { status: 409 });
  }

  const passwordHash = await hashPassword(password);
  const user = await createUser({ email, name: name || email.split("@")[0], passwordHash });

  return NextResponse.json({
    ok: true,
    userId: user.id,
    message: "Account created. Please sign in.",
  });
}
