import type { Metadata } from "next";
import { AboutContent } from "@/components/subpages/AboutContent";
import { SubpageHero } from "@/components/subpages/SubpageHero";
import { SubpageLayout } from "@/components/landing/SubpageLayout";
import { OrganizationJsonLd } from "@/components/seo/OrganizationJsonLd";
import { SITE_NAME } from "@/lib/brand";

export const metadata: Metadata = {
  title: `About | ${SITE_NAME}`,
  description: "On-chain USDT address verification and single-chain swap on TRON, Ethereum, and BSC.",
};

export default function AboutPage() {
  return (
    <SubpageLayout width="5xl" centerHeader={false}>
      <OrganizationJsonLd />
      <SubpageHero page="about" />
      <AboutContent />
    </SubpageLayout>
  );
}
