// ---------- File: apps/app/lib/auth.ts ----------
import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";

export const authOptions: NextAuthOptions = {
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID || "",
      clientSecret: process.env.GITHUB_SECRET || "",
      profile(profile) {
        // Ensure we keep the GitHub login as "handle"
        return {
          id: String(profile.id),
          name: profile.name || profile.login,
          email: profile.email,
          image: profile.avatar_url,
          handle: profile.login, // custom property we pass through via callbacks
        } as any;
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      // Persist the GitHub handle onto the token
      if (user) (token as any).handle = (user as any).handle;
      return token;
    },
    async session({ session, token }) {
      // Expose handle to the client session
      (session.user as any).handle = (token as any).handle;
      return session;
    },
  },
  session: { strategy: "jwt" },
};