import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { NextResponse } from "next/server"

export async function GET() {
  const session = await getServerSession(authOptions) as any
  if (!session?.accessToken) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
  }

  const res = await fetch("https://api.spotify.com/v1/me/albums?limit=50", {
    headers: { Authorization: `Bearer ${session.accessToken}` },
  })

  const data = await res.json()
  return NextResponse.json(data)
}