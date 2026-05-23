/** Server-side: used by NextAuth provider registration. */
export const googleAuthEnabled =
  Boolean(process.env.AUTH_GOOGLE_ID?.trim()) &&
  Boolean(process.env.AUTH_GOOGLE_SECRET?.trim());

/** Client-side: set NEXT_PUBLIC_ENABLE_GOOGLE_AUTH=true when Google OAuth is configured. */
export const googleAuthEnabledClient = process.env.NEXT_PUBLIC_ENABLE_GOOGLE_AUTH === "true";
