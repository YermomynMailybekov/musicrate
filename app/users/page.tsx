import { supabase } from "@/lib/supabase"

export default async function Users() {
  const { data: users } = await supabase
    .from("users")
    .select("*, ratings(score)")
    .order("created_at", { ascending: false })

  return (
    <main className="min-h-screen px-8 py-12 max-w-6xl mx-auto">

      <div className="mb-10">
        <p className="text-white/30 text-sm mb-2">сообщество</p>
        <h1 className="text-4xl font-bold">люди</h1>
        <p className="text-white/40 text-sm mt-2">{users?.length ?? 0} пользователей</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {users?.map((user) => {
          const avgScore = user.ratings?.length
            ? (user.ratings.reduce((a: number, b: any) => a + b.score, 0) / user.ratings.length).toFixed(1)
            : null

          return (
            <div
              key={user.id}
              className="bg-white/5 border border-white/10 rounded-2xl p-5 flex items-center gap-5"
            >
              {user.avatar_url ? (
                <img src={user.avatar_url} alt="avatar" className="w-14 h-14 rounded-2xl flex-shrink-0" />
              ) : (
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-xl flex-shrink-0">
                  🎵
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <p className="font-medium">{user.name}</p>
                  {avgScore && (
                    <div className="flex items-center gap-1">
                      <span className="text-lg font-semibold">{avgScore}</span>
                      <span className="text-xs text-white/30">средняя</span>
                    </div>
                  )}
                </div>
                <p className="text-xs text-white/30">{user.ratings?.length ?? 0} оценок</p>
              </div>
            </div>
          )
        })}
      </div>

    </main>
  )
}