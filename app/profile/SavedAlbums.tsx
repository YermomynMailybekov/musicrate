"use client"

import { useState } from "react"
import { supabase } from "@/lib/supabase"
import Link from "next/link"

export default function SavedAlbums({ userId }: { userId: string }) {
  const [loading, setLoading] = useState(false)
  const [albums, setAlbums] = useState<any[]>([])
  const [imported, setImported] = useState(false)
  const [progress, setProgress] = useState("")

  const handleImport = async () => {
    setLoading(true)
    setProgress("загружаем из Spotify...")

    const res = await fetch("/api/spotify/saved-albums")
    const data = await res.json()
    const items = data.items ?? []

    setProgress(`нашли ${items.length} альбомов, сохраняем на сервере...`)

    // send a request to the server-side import endpoint which will
    // fetch all pages and upsert using the Supabase service role
    const importRes = await fetch('/api/spotify/import-saved', { method: 'POST' })
    const importData = await importRes.json()

    if (!importRes.ok) {
      console.error('Import endpoint error', importData)
      setProgress('ошибка: ' + (importData?.error?.message ?? JSON.stringify(importData)))
      setLoading(false)
      return
    }

    const saved = importData.saved ?? []
    setAlbums(saved)
    setImported(true)
    setLoading(false)
  }

  if (imported) {
    return (
      <div className="mb-10">
        <p className="text-white/30 text-sm mb-4">
          твои сохранённые альбомы из Spotify — {albums.length} шт
        </p>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {albums.map((album) => (
            <Link
              key={album.id}
              href={`/albums/${album.id}`}
              className="flex flex-col gap-2 group cursor-pointer"
            >
              {album.cover_url ? (
                <img
                  src={album.cover_url}
                  alt={album.title}
                  className="w-full aspect-square rounded-xl object-cover group-hover:opacity-70 transition"
                />
              ) : (
                <div className="w-full aspect-square rounded-xl bg-white/5 flex items-center justify-center text-4xl">
                  🎵
                </div>
              )}
              <div>
                <p className="text-sm font-medium truncate">{album.title}</p>
                <p className="text-xs text-white/40 truncate">{album.artist}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="mb-10">
      <button
        onClick={handleImport}
        disabled={loading}
        className="text-sm bg-green-500 text-black font-medium px-5 py-2 rounded-full hover:bg-green-400 transition disabled:opacity-50"
      >
        {loading ? progress : "загрузить мои альбомы из Spotify"}
      </button>
      <p className="text-white/30 text-xs mt-2">
        все сохранённые альбомы появятся на платформе и их можно будет оценить
      </p>
    </div>
  )
}