"use client"

import { useSession, signIn, signOut } from "next-auth/react"
import Link from "next/link"

export default function AuthButton() {
  const { data: session, status } = useSession()

  if (status === "loading") {
    return <div className="w-8 h-8 rounded-full bg-white/10 animate-pulse" />
  }

  if (session) {
    return (
      <div className="flex items-center gap-3">
        <Link href="/profile" className="flex items-center gap-2 hover:opacity-80 transition">
          {session.user?.image && (
            <img
              src={session.user.image}
              alt="avatar"
              width={32}
              height={32}
              className="rounded-full"
            />
          )}
          <span className="text-sm text-white/70">{session.user?.name}</span>
        </Link>
        <button
          onClick={() => signOut()}
          className="text-sm text-white/30 hover:text-white transition"
        >
          выйти
        </button>
      </div>
    )
  }

  return (
    <button
      onClick={() => signIn("spotify")}
      className="text-sm bg-white text-black font-medium px-4 py-2 rounded-full hover:bg-white/90 transition"
    >
      войти через Spotify
    </button>
  )
}