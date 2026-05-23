"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function SignupForm() {
  const t = useTranslation();
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password }),
    });
    const json = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };

    if (!res.ok || !json.ok) {
      setBusy(false);
      if (json.error === "email_exists") setError(t.account.emailExists);
      else if (json.error === "password_too_short") setError(t.account.passwordShort);
      else setError(t.account.signupError);
      return;
    }

    const login = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl: "/account",
    });
    setBusy(false);
    if (login?.error) {
      router.push("/login");
      return;
    }
    router.push("/account");
    router.refresh();
  };

  return (
    <form onSubmit={(e) => void submit(e)} className="space-y-4">
      <div>
        <label className="mb-1 block text-[12px] text-foreground/45">{t.account.name}</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="vx-input h-12 w-full text-[14px]"
          autoComplete="name"
        />
      </div>
      <div>
        <label className="mb-1 block text-[12px] text-foreground/45">{t.account.email}</label>
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="vx-input h-12 w-full text-[14px]"
          autoComplete="email"
        />
      </div>
      <div>
        <label className="mb-1 block text-[12px] text-foreground/45">{t.account.password}</label>
        <input
          type="password"
          required
          minLength={8}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="vx-input h-12 w-full text-[14px]"
          autoComplete="new-password"
        />
        <p className="mt-1 text-[11px] text-foreground/35">{t.account.passwordHint}</p>
      </div>
      {error ? <p className="text-[13px] text-danger">{error}</p> : null}
      <button type="submit" disabled={busy} className="vx-btn-primary w-full">
        {busy ? t.account.signingUp : t.account.createAccount}
      </button>
      <p className="text-center text-[13px] text-foreground/45">
        {t.account.hasAccount}{" "}
        <Link href="/login" className="font-medium text-foreground underline-offset-2 hover:underline">
          {t.account.signIn}
        </Link>
      </p>
    </form>
  );
}
