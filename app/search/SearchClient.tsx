"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"

export default function SearchClient() {
  const [query, setQuery] = useState("")
  const [results, setResults] = useState<any[]>([])
  const [loading, setLoading] = useState(false)
  const [importing, setImporting] = useState<string | null>(null)

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim()) return
    setLoading(true)

    const url = "/api/spotify/search?q=" + encodeURIComponent(query)
    const res = await fetch(url)
    const data = await res.json()
    setResults(data.albums ?? [])
    setLoading(false)
  }

  const handleImport = async (album: any) => {
    setImporting(album.id)

    const { data, error } = await supabase
      .from("albums")
      .upsert({
        spotify_id: album.id,
        title: album.name,
        artist: album.artists?.map((a: any) => a.name).join(", "),
        year: parseInt(album.release_date?.split("-")[0] ?? "0"),
        genre: "Unknown",
        cover_url: album.images?.[0]?.url,
        cover_emoji: "🎵",
      }, { onConflict: "spotify_id" })
      .select()
      .single()

    setImporting(null)
    if (!error && data) {
      window.location.href = "/albums/" + data.id
    }
  }

  return (
    <div>
      <form onSubmit={handleSearch} className="flex gap-3 mb-8">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="название альбома или артист..."
          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white placeholder:text-white/30 outline-none focus:border-white/30 transition"
        />
        <button
          type="submit"
          disabled={loading}
          className="text-sm bg-white text-black font-medium px-6 py-3 rounded-2xl hover:bg-white/90 transition disabled:opacity-50"
        >
          {loading ? "ищем..." : "найти"}
        </button>
      </form>

      <div className="flex flex-col gap-3">
        {results.map((album) => (
          <div key={album.id} className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl px-5 py-4">
            {album.images?.[0]?.url ? (
              <img src={album.images[0].url} alt={album.name} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
            ) : (
              <div className="w-14 h-14 rounded-xl bg-white/10 flex items-center justify-center text-2xl flex-shrink-0">🎵</div>
            )}
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{album.name}</p>
              <p className="text-sm text-white/40 truncate">
                {album.artists?.map((a: any) => a.name).join(", ")} · {album.release_date?.split("-")[0]}
              </p>
            </div>
            <button
              onClick={() => handleImport(album)}
              disabled={importing === album.id}
              className="text-sm bg-white/10 border border-white/10 text-white px-4 py-2 rounded-xl hover:bg-white/20 transition disabled:opacity-50 flex-shrink-0"
            >
              {importing === album.id ? "..." : "оценить →"}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}