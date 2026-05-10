import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET(req: Request) {
  const session = await getServerSession(authOptions) as any
  const { searchParams } = new URL(req.url)
  const albumId = searchParams.get("albumId")

  if (!albumId) return NextResponse.json({ tracks: [] })

  const token = session?.accessToken
  if (!token) return NextResponse.json({ tracks: [] })

  const res = await fetch(`https://api.spotify.com/v1/albums/${albumId}/tracks?limit=20`, {
    headers: { Authorization: `Bearer ${token}` },
  })
  const data = await res.json()
  return NextResponse.json({ tracks: data.items ?? [] })
}