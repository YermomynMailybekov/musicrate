import { supabase } from "@/lib/supabase"
import Link from "next/link"

export default async function ChartsPage() {
  const { data: albums } = await supabase
    .from("albums")
    .select("*, ratings(score)")
    .order("created_at", { ascending: false })

  const ranked = (albums ?? [])
    .map((album) => {
      const scores = (album.ratings ?? []).map((r: any) => r.score)
      const avg = scores.length
        ? scores.reduce((a: number, b: number) => a + b, 0) / scores.length
        : null
      return { ...album, avg, count: scores.length }
    })
    .filter((a) => a.avg !== null)
    .sort((a, b) => b.avg - a.avg)
    .slice(0, 50)

  return (
    <main className="min-h-screen px-8 py-12 max-w-3xl mx-auto">
      <div className="mb-10">
        <p className="text-white/30 text-xs mb-2 tracking-widest uppercase">рейтинг</p>
        <h1 className="text-4xl font-semibold">чарт альбомов</h1>
        <p className="text-white/40 text-sm mt-2">топ по средней оценке пользователей</p>
      </div>

      {ranked.length === 0 && (
        <p className="text-white/30">пока нет оценённых альбомов</p>
      )}

      <div className="flex flex-col gap-3">
        {ranked.map((album, i) => (
          <Link
            key={album.id}
            href={`/albums/${album.id}`}
            className="flex items-center gap-5 bg-white/5 border border-white/10 rounded-2xl px-5 py-4 hover:bg-white/10 transition"
          >
            <span className="text-2xl font-semibold text-white/20 w-8 text-right flex-shrink-0">
              {i + 1}
            </span>
            {album.cover_url ? (
              <img src={album.cover_url} alt={album.title} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
            ) : (
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-xl flex-shrink-0">🎵</div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{album.title}</p>
              <p className="text-sm text-white/40 truncate">{album.artist} · {album.year}</p>
            </div>
            <div className="text-right flex-shrink-0">
              <p className="text-xl font-semibold">{album.avg.toFixed(1)}</p>
              <p className="text-xs text-white/30">{album.count} {album.count === 1 ? "оценка" : "оценок"}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}
