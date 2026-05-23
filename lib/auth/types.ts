export type UserRecord = {
  id: string;
  email: string;
  name: string;
  passwordHash?: string;
  googleId?: string;
  image?: string;
  createdAt: string;
};

export type UserWalletRecord = {
  id: string;
  userId: string;
  chain: "tron" | "evm";
  address: string;
  verifiedAt: string;
};

export type WalletChallenge = {
  id: string;
  userId: string;
  chain: "tron" | "evm";
  address: string;
  message: string;
  expiresAt: string;
};
