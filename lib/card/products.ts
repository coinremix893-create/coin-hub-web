export type CardNetwork = "visa" | "mastercard";

export type CardProduct = {
  id: string;
  tierKey: "standard" | "pro" | "master" | "premium";
  currency: "USD" | "HKD";
  network: CardNetwork;
  issuerKey: "sg" | "hk" | "us";
  activationFee: string;
  topUp: string;
  featured?: boolean;
  /** Premium tiers stay coming-soon even when user is eligible. */
  comingSoon?: boolean;
};

export const CARD_PRODUCTS: CardProduct[] = [
  {
    id: "hkd-pro",
    tierKey: "pro",
    currency: "HKD",
    network: "visa",
    issuerKey: "hk",
    activationFee: "15 USDT",
    topUp: "50 USDT",
  },
  {
    id: "usd-master",
    tierKey: "master",
    currency: "USD",
    network: "mastercard",
    issuerKey: "us",
    activationFee: "17 USDT",
    topUp: "50 USDT",
  },
  {
    id: "usd-pro",
    tierKey: "pro",
    currency: "USD",
    network: "visa",
    issuerKey: "hk",
    activationFee: "15 USDT",
    topUp: "50 USDT",
  },
  {
    id: "usd-premium",
    tierKey: "premium",
    currency: "USD",
    network: "visa",
    issuerKey: "sg",
    activationFee: "75 USD",
    topUp: "0 USDT",
    featured: true,
    comingSoon: true,
  },
];
