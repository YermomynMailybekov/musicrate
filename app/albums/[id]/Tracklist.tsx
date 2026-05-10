"use client"

import { useState, useEffect } from "react"

export default function Tracklist({ spotifyId }: { spotifyId: string }) {
  const [tracks, setTracks] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch(`/api/spotify/tracks?albumId=${spotifyId}`)
      .then(r => r.json())
      .then(data => {
        setTracks(data.tracks ?? [])
        setLoading(false)
      })
      .catch(() => setLoading(false))
  }, [spotifyId])

  if (loading) return (
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-5">
      <p className="text-white/30 text-sm text-center">загружаем треки...</p>
    </div>
  )

  if (!tracks.length) return null

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden">
      {tracks.map((track: any, i: number) => (
        <div key={track.id} className={`flex items-center gap-4 px-5 py-3 ${i !== tracks.length - 1 ? "border-b border-white/5" : ""}`}>
          <span className="text-white/30 text-sm w-5 text-right flex-shrink-0">{i + 1}</span>
          <div className="flex-1 min-w-0">
            <p className="text-sm truncate">{track.name}</p>
          </div>
          <span className="text-white/30 text-xs flex-shrink-0">
            {Math.floor(track.duration_ms / 60000)}:{String(Math.floor((track.duration_ms % 60000) / 1000)).padStart(2, "0")}
          </span>
        </div>
      ))}
    </div>
  )
}