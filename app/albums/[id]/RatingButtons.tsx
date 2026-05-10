"use client"

import { useState, useEffect } from "react"
import { supabase } from "@/lib/supabase"
import { useSession } from "next-auth/react"

export default function RatingButtons({ albumId }: { albumId: string }) {
  const { data: session } = useSession()
  const [selected, setSelected] = useState<number | null>(null)
  const [comment, setComment] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [existingScore, setExistingScore] = useState<number | null>(null)
  const [existingComment, setExistingComment] = useState("")

  useEffect(() => {
    const fetchExisting = async () => {
      if (!session?.user?.email) return

      const { data: user } = await supabase
        .from("users")
        .select("id")
        .eq("email", session.user.email)
        .single()

      if (!user) return

      const { data: rating } = await supabase
        .from("ratings")
        .select("score, comment")
        .eq("album_id", albumId)
        .eq("user_id", user.id)
        .single()

      if (rating) {
        setExistingScore(rating.score)
        setExistingComment(rating.comment ?? "")
        setSelected(rating.score)
        setComment(rating.comment ?? "")
        setSubmitted(true)
      }
    }

    fetchExisting()
  }, [session, albumId])

  const handleSubmit = async () => {
    if (!selected) return
    setLoading(true)

    const { data: user } = await supabase
      .from("users")
      .select("id")
      .eq("email", session?.user?.email)
      .single()

    const { error } = await supabase
      .from("ratings")
      .upsert({
        album_id: albumId,
        user_id: user?.id ?? null,
        score: selected,
        comment: comment.trim() || null,
      }, { onConflict: "album_id,user_id" })

    setLoading(false)
    if (!error) {
      setSubmitted(true)
      setExistingScore(selected)
      setExistingComment(comment)
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-white/40">твоя оценка</p>
        {!session && (
          <p className="text-xs text-white/30">войди через Spotify чтобы оценить</p>
        )}
        {existingScore && (
          <p className="text-xs text-white/30">уже оценено — можешь изменить</p>
        )}
      </div>

      <div className="flex gap-2 flex-wrap mb-4">
        {[1,2,3,4,5,6,7,8,9,10].map((n) => (
          <button
            key={n}
            onClick={() => { setSelected(n); setSubmitted(false) }}
            disabled={!session}
            className={`w-10 h-10 rounded-xl border text-sm font-medium transition
              ${selected === n
                ? "bg-white text-black border-white"
                : "border-white/10 hover:bg-white hover:text-black hover:border-white disabled:opacity-30 disabled:cursor-not-allowed"
              }`}
          >
            {n}
          </button>
        ))}
      </div>

      {selected && !submitted && session && (
        <div className="flex flex-col gap-3">
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="напиши что думаешь об альбоме... (необязательно)"
            rows={3}
            className="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/20 outline-none focus:border-white/30 transition resize-none"
          />
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="self-start text-sm bg-white text-black font-medium px-5 py-2 rounded-full hover:bg-white/90 transition disabled:opacity-50"
          >
            {loading ? "сохраняем..." : existingScore ? `изменить на ${selected}/10` : `поставить ${selected}/10`}
          </button>
        </div>
      )}

      {submitted && (
        <div className="flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <span className="text-green-400 text-sm">✓ твоя оценка: {selected}/10</span>
            <button
              onClick={() => setSubmitted(false)}
              className="text-white/30 text-xs hover:text-white/60 transition"
            >
              изменить
            </button>
          </div>
          {existingComment && (
            <p className="text-sm text-white/40 italic">"{existingComment}"</p>
          )}
        </div>
      )}
    </div>
  )
}