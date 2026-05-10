import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { supabase } from "@/lib/supabase"
import { NextResponse } from "next/server"

export async function POST() {
  const session = await getServerSession(authOptions) as any
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const items: any[] = []
  let url = "https://api.spotify.com/v1/me/albums?limit=50"

  while (url) {
    const res = await fetch(url, {
      headers: { Authorization: `Bearer ${session.accessToken}` },
    })
    const data = await res.json()
    if (!res.ok) break
    items.push(...(data.items ?? []))
    url = data.next
  }

  const albumsToSave = items.map((item: any) => ({
    spotify_id: item.album.id,
    title: item.album.name,
    artist: item.album.artists?.map((a: any) => a.name).join(", "),
    year: parseInt(item.album.release_date?.split("-")[0] ?? "0"),
    genre: "Unknown",
    cover_url: item.album.images?.[0]?.url,
    cover_emoji: "🎵",
  }))

  const { data: saved, error } = await supabase
    .from("albums")
    .upsert(albumsToSave, { onConflict: "spotify_id" })
    .select()

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }

  return NextResponse.json({ saved })
}