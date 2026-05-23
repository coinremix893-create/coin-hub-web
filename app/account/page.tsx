import type { Metadata } from "next";
import { AccountPageShell } from "@/components/account/AccountPageShell";
import { SITE_NAME } from "@/lib/brand";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: `My account | ${SITE_NAME}`,
  description: "Manage linked wallets, virtual card eligibility, and membership.",
  alternates: { canonical: `${SITE_URL}/account` },
  robots: { index: false, follow: false },
};

export default function AccountPage() {
  return <AccountPageShell />;
}
