import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const session = await getServerSession(authOptions) as any
  const { searchParams } = new URL(req.url)
  const q = searchParams.get("q")

  if (!q) return NextResponse.json({ albums: [] })
  if (!session?.accessToken) return NextResponse.json({ albums: [] })

  const res = await fetch(
    "https://api.spotify.com/v1/search?q=" + encodeURIComponent(q) + "&type=album&limit=10",
    { headers: { Authorization: "Bearer " + session.accessToken } }
  )
  const data = await res.json()
  return NextResponse.json({ albums: data.albums?.items ?? [] })
}