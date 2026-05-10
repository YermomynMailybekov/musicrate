"use client"

import { useState, useEffect } from "react"

type Period = "short_term" | "medium_term" | "long_term"

const periodLabels: Record<Period, string> = {
  short_term: "4 недели",
  medium_term: "6 месяцев",
  long_term: "год",
}

export default function SpotifyImport({ accessToken }: { accessToken: string }) {
  const [period, setPeriod] = useState<Period>("short_term")
  const [loading, setLoading] = useState(true)
  const [topArtists, setTopArtists] = useState<any[]>([])
  const [topTracks, setTopTracks] = useState<any[]>([])
  const [topAlbums, setTopAlbums] = useState<any[]>([])

  const load = async (p: Period) => {
    setLoading(true)
    const [artistsRes, tracksRes] = await Promise.all([
      fetch(`https://api.spotify.com/v1/me/top/artists?limit=8&time_range=${p}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
      fetch(`https://api.spotify.com/v1/me/top/tracks?limit=50&time_range=${p}`, {
        headers: { Authorization: `Bearer ${accessToken}` },
      }),
    ])

    const artistsData = await artistsRes.json()
    const tracksData = await tracksRes.json()

    setTopArtists(artistsData.items ?? [])
    setTopTracks((tracksData.items ?? []).slice(0, 8))

    const seen = new Set()
    const albums: any[] = []
    for (const track of tracksData.items ?? []) {
      if (!seen.has(track.album.id)) {
        seen.add(track.album.id)
        albums.push(track.album)
      }
      if (albums.length >= 8) break
    }
    setTopAlbums(albums)
    setLoading(false)
  }

  useEffect(() => { load(period) }, [period])

  const handlePeriod = (p: Period) => {
    setPeriod(p)
  }

  return (
    <div className="mb-10 flex flex-col gap-8">

      {/* Переключатель периода */}
      <div className="flex gap-2">
        {(Object.keys(periodLabels) as Period[]).map((p) => (
          <button
            key={p}
            onClick={() => handlePeriod(p)}
            className={`text-xs px-4 py-2 rounded-full border transition ${
              period === p
                ? "bg-white text-black border-white font-medium"
                : "bg-white/5 text-white/50 border-white/10 hover:text-white hover:border-white/30"
            }`}
          >
            {periodLabels[p]}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex flex-col gap-4">
          <div className="h-4 w-32 bg-white/10 rounded animate-pulse" />
          <div className="flex gap-2">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-8 w-24 bg-white/10 rounded-full animate-pulse" />
            ))}
          </div>
        </div>
      ) : (
        <>
          {topArtists.length > 0 && (
            <div>
              <p className="text-white/30 text-xs mb-4 tracking-widest uppercase">топ артисты</p>
              <div className="flex flex-wrap gap-2">
                {topArtists.map((artist) => (
                  <div key={artist.id} className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
                    {artist.images?.[0]?.url && (
                      <img src={artist.images[0].url} alt={artist.name} className="w-6 h-6 rounded-full object-cover" />
                    )}
                    <span className="text-sm">{artist.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {topAlbums.length > 0 && (
            <div>
              <p className="text-white/30 text-xs mb-4 tracking-widest uppercase">топ альбомы</p>
              <div className="grid grid-cols-4 gap-3">
                {topAlbums.map((album) => (
                  <div key={album.id} className="flex flex-col gap-2">
                    {album.images?.[0]?.url && (
                      <img src={album.images[0].url} alt={album.name} className="w-full aspect-square rounded-xl object-cover" />
                    )}
                    <div>
                      <p className="text-sm font-medium truncate">{album.name}</p>
                      <p className="text-xs text-white/40 truncate">{album.artists?.map((a: any) => a.name).join(", ")}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {topTracks.length > 0 && (
            <div>
              <p className="text-white/30 text-xs mb-4 tracking-widest uppercase">топ треки</p>
              <div className="flex flex-col gap-2">
                {topTracks.map((track, i) => (
                  <div key={track.id} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
                    <span className="text-white/30 text-sm w-5">{i + 1}</span>
                    {track.album?.images?.[0]?.url && (
                      <img src={track.album.images[0].url} alt={track.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" />
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="font-medium truncate">{track.name}</p>
                      <p className="text-sm text-white/40 truncate">{track.artists?.map((a: any) => a.name).join(", ")}</p>
                    </div>
                    <span className="text-xs text-white/30 flex-shrink-0 hidden md:block">{track.album?.name}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </>
      )}
    </div>
  )
}