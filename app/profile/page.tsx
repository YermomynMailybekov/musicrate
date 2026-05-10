import { getServerSession } from "next-auth/next"
import { authOptions } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { redirect } from "next/navigation"
import Link from "next/link"
import SavedAlbums from "./SavedAlbums"
import SpotifyImport from "./SpotifyImport"

export default async function ProfilePage() {
  const session = await getServerSession(authOptions) as any
  if (!session) redirect("/")

  const { data: user } = await supabase
    .from("users")
    .select("*")
    .eq("email", session.user?.email)
    .single()

  const { data: ratings } = await supabase
    .from("ratings")
    .select("*, albums(title, artist, cover_url, cover_emoji)")
    .eq("user_id", user?.id)
    .order("created_at", { ascending: false })

  return (
    <main className="min-h-screen px-8 py-12 max-w-3xl mx-auto">

      {/* Header */}
      <div className="flex items-center gap-5 mb-10">
        {user?.avatar_url ? (
          <img src={user.avatar_url} alt="avatar" className="w-16 h-16 rounded-full" />
        ) : (
          <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center text-2xl">🎵</div>
        )}
        <div>
          <h1 className="text-2xl font-semibold">{user?.name}</h1>
          <p className="text-white/40 text-sm mt-0.5">{ratings?.length ?? 0} оценок</p>
        </div>
      </div>

      {/* Импорт */}
      {session.accessToken && (
        <div className="flex flex-col gap-3 mb-10">
          <SpotifyImport accessToken={session.accessToken} />
          <SavedAlbums userId={user?.id} />
        </div>
      )}

      {/* Оценки */}
      <div>
        <p className="text-white/30 text-xs mb-4 tracking-widest uppercase">последние оценки</p>
        <div className="flex flex-col gap-2">
          {ratings?.length === 0 && (
            <p className="text-white/30 text-sm">
              ещё нет оценок —{" "}
              <Link href="/albums" className="text-white/60 hover:text-white transition">
                оцени альбом
              </Link>
            </p>
          )}
          {ratings?.map((r: any) => (
            <Link
              key={r.id}
              href={`/albums/${r.albums?.id ?? ""}`}
              className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 hover:bg-white/10 transition"
            >
              {r.albums?.cover_url ? (
                <img src={r.albums.cover_url} alt={r.albums.title} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
              ) : (
                <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center text-lg flex-shrink-0">
                  {r.albums?.cover_emoji ?? "🎵"}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{r.albums?.title}</p>
                <p className="text-sm text-white/40 truncate">{r.albums?.artist}</p>
              </div>
              <span className="text-lg font-semibold flex-shrink-0">
                {r.score}<span className="text-white/30 text-sm">/10</span>
              </span>
            </Link>
          ))}
        </div>
      </div>

    </main>
  )
}