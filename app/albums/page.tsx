import Link from "next/link"
import { supabase } from "@/lib/supabase"

export default async function Albums() {
  const { data: albums, error } = await supabase
    .from("albums")
    .select("*")
    .order("created_at", { ascending: false })

  if (error) return <div className="p-8 text-white/50">ошибка загрузки</div>

  return (
    <main className="min-h-screen px-8 py-12 max-w-6xl mx-auto">

      <div className="flex items-end justify-between mb-10">
        <div>
          <p className="text-white/30 text-sm mb-2">каталог</p>
          <h1 className="text-4xl font-bold">альбомы</h1>
        </div>
        <input
          type="text"
          placeholder="поиск..."
          className="bg-white/5 border border-white/10 rounded-full px-5 py-2 text-sm text-white placeholder:text-white/30 outline-none focus:border-white/30 transition w-64"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {albums?.map((album) => (
          <Link
            key={album.id}
            href={`/albums/${album.id}`}
            className="group bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 hover:border-white/20 transition cursor-pointer block"
          >
            <div className="w-full aspect-square bg-white/5 rounded-xl flex items-center justify-center text-6xl mb-4">
              {album.cover_emoji}
            </div>
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <p className="font-medium truncate">{album.title}</p>
                <p className="text-sm text-white/40 mt-0.5">{album.artist} · {album.year}</p>
                <p className="text-xs text-white/25 mt-1">{album.genre}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>

    </main>
  )
}