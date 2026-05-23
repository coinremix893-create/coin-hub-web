import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import Google from "next-auth/providers/google";
import { authConfig } from "@/auth.config";
import { googleAuthEnabled } from "@/lib/auth/google-enabled";
import { findUserByEmail, findUserByGoogleId, createUser } from "@/lib/auth/store";
import { verifyPassword } from "@/lib/auth/password";

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  secret: process.env.AUTH_SECRET || "coin-hub-dev-secret-change-in-production",
  providers: [
    ...(googleAuthEnabled
      ? [
          Google({
            clientId: process.env.AUTH_GOOGLE_ID!,
            clientSecret: process.env.AUTH_GOOGLE_SECRET!,
          }),
        ]
      : []),
    Credentials({
      name: "Email",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const email = String(credentials?.email || "").trim().toLowerCase();
        const password = String(credentials?.password || "");
        if (!email || !password) return null;

        const user = await findUserByEmail(email);
        if (!user?.passwordHash) return null;
        const ok = await verifyPassword(password, user.passwordHash);
        if (!ok) return null;

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
        };
      },
    }),
  ],
  callbacks: {
    ...authConfig.callbacks,
    async signIn({ account, profile }) {
      if (account?.provider === "google" && profile?.email) {
        const email = profile.email.toLowerCase();
        let existing = account.providerAccountId
          ? await findUserByGoogleId(account.providerAccountId)
          : null;
        if (!existing) existing = await findUserByEmail(email);
        if (!existing) {
          await createUser({
            email,
            name: profile.name || email.split("@")[0],
            googleId: account.providerAccountId,
            image: typeof profile.image === "string" ? profile.image : undefined,
          });
        }
      }
      return true;
    },
    async jwt({ token, user, account, profile }) {
      if (user?.id) token.uid = user.id;
      if (account?.provider === "google" && profile?.email) {
        const email = profile.email.toLowerCase();
        const dbUser =
          (account.providerAccountId
            ? await findUserByGoogleId(account.providerAccountId)
            : null) ?? (await findUserByEmail(email));
        if (dbUser) token.uid = dbUser.id;
      }
      return token;
    },
  },
});
