import RatingButtons from "./RatingButtons"
import Tracklist from "./Tracklist"
import { supabase } from "@/lib/supabase"

export default async function AlbumPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  const { data: album } = await supabase
    .from("albums")
    .select("*, ratings(score, comment, created_at)")
    .eq("id", id)
    .single()

  if (!album) return <div className="p-8 text-white/50">альбом не найден</div>

  const scores = (album.ratings ?? []).map((r: any) => r.score)
  const avgRating = scores.length
    ? (scores.reduce((a: number, b: number) => a + b, 0) / scores.length).toFixed(1)
    : null

  const reviews = (album.ratings ?? []).filter((r: any) => r.comment)

  return (
    <div className="min-h-screen relative overflow-x-hidden">

      {album.cover_url && (
        <>
          <div
            className="fixed inset-0 z-0"
            style={{
              backgroundImage: `url(${album.cover_url})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              filter: "blur(40px) brightness(0.4) saturate(1.8)",
              transform: "scale(1.15)",
            }}
          />
          <div className="fixed inset-0 z-0 bg-black/40" />
        </>
      )}
      {!album.cover_url && <div className="fixed inset-0 z-0 bg-black" />}

      <main className="relative z-10 flex flex-col items-center px-6 pt-16 pb-24 max-w-3xl mx-auto w-full">

        <div
          className="w-52 h-52 rounded-3xl overflow-hidden mb-6"
          style={{ boxShadow: "0 24px 60px rgba(0,0,0,0.7)" }}
        >
          {album.cover_url ? (
            <img src={album.cover_url} alt={album.title} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full bg-white/10 flex items-center justify-center text-6xl">🎵</div>
          )}
        </div>

        <div className="text-center mb-4">
          <h1 className="text-3xl font-semibold tracking-tight mb-1">{album.title}</h1>
          <p className="text-white/50 text-lg">{album.artist}</p>
          <p className="text-white/30 text-sm mt-1">
            {album.genre !== "Unknown" ? album.genre + " · " : ""}{album.year}
          </p>
        </div>

        <div className="flex items-center gap-3 mb-8 bg-white/10 backdrop-blur-md rounded-2xl px-8 py-4 border border-white/10">
          {avgRating ? (
            <>
              <span className="text-4xl font-semibold">{avgRating}</span>
              <div>
                <p className="text-white/40 text-xs">средняя оценка</p>
                <p className="text-white/40 text-xs">{scores.length} {scores.length === 1 ? "оценка" : "оценок"}</p>
              </div>
            </>
          ) : (
            <span className="text-white/40 text-sm">первым оцени этот альбом</span>
          )}
        </div>

        <div className="w-full mb-10">
          <RatingButtons albumId={album.id} />
        </div>

        {reviews.length > 0 && (
          <div className="w-full mb-10">
            <p className="text-white/30 text-xs mb-4 text-center tracking-widest uppercase">рецензии · {reviews.length}</p>
            <div className="flex flex-col gap-3">
              {reviews.map((r: any, i: number) => (
                <div key={i} className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map((star) => (
                        <span key={star} className={`text-base ${star <= Math.round(r.score / 2) ? "text-yellow-400" : "text-white/15"}`}>
                          ★
                        </span>
                      ))}
                    </div>
                    <span className="text-xs text-white/40">{r.score}/10</span>
                  </div>
                  <p className="text-white/80 text-sm leading-relaxed">{r.comment}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {album.spotify_id && (
          <div className="w-full">
            <p className="text-white/30 text-xs mb-4 text-center tracking-widest uppercase">треклист</p>
            <Tracklist spotifyId={album.spotify_id} />
          </div>
        )}

      </main>
    </div>
  )
}