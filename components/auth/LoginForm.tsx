"use client";

import { useTranslation } from "@/components/i18n/LocaleProvider";
import { googleAuthEnabledClient } from "@/lib/auth/google-enabled";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

export function LoginForm() {
  const t = useTranslation();
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/account";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
      callbackUrl,
    });
    setBusy(false);
    if (res?.error) {
      setError(t.account.loginError);
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  };

  const googleLogin = () => {
    void signIn("google", { callbackUrl });
  };

  return (
    <form onSubmit={submit} className="space-y-4">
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
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="vx-input h-12 w-full text-[14px]"
          autoComplete="current-password"
        />
      </div>
      {error ? <p className="text-[13px] text-danger">{error}</p> : null}
      <button type="submit" disabled={busy} className="vx-btn-primary w-full">
        {busy ? t.account.signingIn : t.account.signIn}
      </button>
      {googleAuthEnabledClient ? (
        <button type="button" onClick={googleLogin} className="vx-btn-secondary w-full">
          {t.account.signInGoogle}
        </button>
      ) : null}
      <p className="text-center text-[13px] text-foreground/45">
        {t.account.noAccount}{" "}
        <Link href="/signup" className="font-medium text-foreground underline-offset-2 hover:underline">
          {t.account.signUp}
        </Link>
      </p>
    </form>
  );
}
