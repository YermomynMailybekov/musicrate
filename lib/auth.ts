import SpotifyProvider from "next-auth/providers/spotify"
import { createClient } from "@supabase/supabase-js"

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
)

export const authOptions = {
  providers: [
    SpotifyProvider({
      clientId: process.env.SPOTIFY_CLIENT_ID!,
      clientSecret: process.env.SPOTIFY_CLIENT_SECRET!,
      authorization: {
        params: {
          scope: "user-read-email user-top-read playlist-read-private user-library-read",
        },
      },
    }),
  ],
  secret: process.env.NEXTAUTH_SECRET,
  callbacks: {
    async signIn({ user, account }: any) {
      if (account?.provider === "spotify") {
        await supabase.from("users").upsert({
          spotify_id: account.providerAccountId,
          name: user.name,
          email: user.email,
          avatar_url: user.image,
        }, { onConflict: "spotify_id" })
      }
      return true
    },
    async session({ session, token }: any) {
      session.accessToken = token.accessToken
      session.spotifyId = token.sub
      return session
    },
    async jwt({ token, account }: any) {
      if (account) {
        token.accessToken = account.access_token
      }
      return token
    },
  },
}