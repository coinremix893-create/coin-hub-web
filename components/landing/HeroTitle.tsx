import { SITE_NAME, SITE_TAGLINE } from "@/lib/brand";

type Props = { mode?: "home" | "swap" };

export function HeroTitle({ mode = "home" }: Props) {
  if (mode === "swap") {
    return (
      <>
        <h1 className="bs-hero-title">
          Multichain <span className="text-accent">Swap</span>
        </h1>
        <p className="bs-hero-sub">
          Exchange USDT and USDC on TRON, Ethereum, and BSC with standard token approvals.
        </p>
      </>
    );
  }

  return (
    <>
      <h1 className="bs-hero-title">
        <span className="hidden min-[480px]:inline">{SITE_NAME} </span>
        Multichain <span className="text-accent">Explorer</span>
      </h1>
      <p className="bs-hero-sub">{SITE_TAGLINE}</p>
    </>
  );
}
