import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import type { UserRecord, UserWalletRecord, WalletChallenge } from "@/lib/auth/types";

const DATA_DIR = path.join(process.cwd(), "data");

async function ensureDataDir() {
  await mkdir(DATA_DIR, { recursive: true });
}

async function readJson<T>(file: string, fallback: T): Promise<T> {
  await ensureDataDir();
  try {
    const raw = await readFile(path.join(DATA_DIR, file), "utf8");
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

async function writeJson<T>(file: string, data: T) {
  await ensureDataDir();
  await writeFile(path.join(DATA_DIR, file), JSON.stringify(data, null, 2), "utf8");
}

export async function findUserByEmail(email: string): Promise<UserRecord | null> {
  const users = await readJson<UserRecord[]>("users.json", []);
  const normalized = email.trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === normalized) ?? null;
}

export async function findUserById(id: string): Promise<UserRecord | null> {
  const users = await readJson<UserRecord[]>("users.json", []);
  return users.find((u) => u.id === id) ?? null;
}

export async function findUserByGoogleId(googleId: string): Promise<UserRecord | null> {
  const users = await readJson<UserRecord[]>("users.json", []);
  return users.find((u) => u.googleId === googleId) ?? null;
}

export async function createUser(input: {
  email: string;
  name: string;
  passwordHash?: string;
  googleId?: string;
  image?: string;
}): Promise<UserRecord> {
  const users = await readJson<UserRecord[]>("users.json", []);
  const user: UserRecord = {
    id: `usr_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    email: input.email.trim().toLowerCase(),
    name: input.name.trim() || input.email.split("@")[0],
    passwordHash: input.passwordHash,
    googleId: input.googleId,
    image: input.image,
    createdAt: new Date().toISOString(),
  };
  users.push(user);
  await writeJson("users.json", users);
  return user;
}

export async function listUserWallets(userId: string): Promise<UserWalletRecord[]> {
  const wallets = await readJson<UserWalletRecord[]>("user-wallets.json", []);
  return wallets.filter((w) => w.userId === userId);
}

export async function addUserWallet(input: {
  userId: string;
  chain: "tron" | "evm";
  address: string;
}): Promise<UserWalletRecord> {
  const wallets = await readJson<UserWalletRecord[]>("user-wallets.json", []);
  const normalized = input.address.trim();
  const existing = wallets.find(
    (w) =>
      w.userId === input.userId &&
      w.chain === input.chain &&
      w.address.toLowerCase() === normalized.toLowerCase()
  );
  if (existing) return existing;

  const wallet: UserWalletRecord = {
    id: `wal_${Date.now()}_${Math.random().toString(36).slice(2, 9)}`,
    userId: input.userId,
    chain: input.chain,
    address: normalized,
    verifiedAt: new Date().toISOString(),
  };
  wallets.push(wallet);
  await writeJson("user-wallets.json", wallets);
  return wallet;
}

export async function removeUserWallet(userId: string, walletId: string): Promise<boolean> {
  const wallets = await readJson<UserWalletRecord[]>("user-wallets.json", []);
  const next = wallets.filter((w) => !(w.id === walletId && w.userId === userId));
  if (next.length === wallets.length) return false;
  await writeJson("user-wallets.json", next);
  return true;
}

export async function saveChallenge(challenge: WalletChallenge) {
  const all = await readJson<WalletChallenge[]>("wallet-challenges.json", []);
  const filtered = all.filter(
    (c) => !(c.userId === challenge.userId && c.address.toLowerCase() === challenge.address.toLowerCase())
  );
  filtered.push(challenge);
  await writeJson("wallet-challenges.json", filtered);
}

export async function consumeChallenge(
  userId: string,
  address: string
): Promise<WalletChallenge | null> {
  const all = await readJson<WalletChallenge[]>("wallet-challenges.json", []);
  const normalized = address.trim().toLowerCase();
  const idx = all.findIndex(
    (c) => c.userId === userId && c.address.toLowerCase() === normalized
  );
  if (idx < 0) return null;
  const [challenge] = all.splice(idx, 1);
  await writeJson("wallet-challenges.json", all);
  if (new Date(challenge.expiresAt).getTime() < Date.now()) return null;
  return challenge;
}
