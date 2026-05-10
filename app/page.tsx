import Link from "next/link"
export default function Home() {
  return (
    <main className="min-h-screen flex flex-col">

    

      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center text-center px-4 gap-6 py-32">
        <div className="text-xs font-medium tracking-widest text-white/40 uppercase">
          музыка. оценки. люди.
        </div>
        <h1 className="text-6xl font-bold tracking-tight leading-none max-w-2xl">
          оценивай музыку,<br />
          <span className="text-white/30">находи своих</span>
        </h1>
        <p className="text-white/50 text-lg max-w-md leading-relaxed">
          платформа где твой вкус — это твой профиль.
          оценивай альбомы, читай рецензии, находи людей с похожей музыкой.
        </p>
        <div className="flex items-center gap-3 mt-4">
          <button className="bg-white text-black font-medium px-6 py-3 rounded-full hover:bg-white/90 transition text-sm">
            войти через Spotify
          </button>
          <Link href="/albums" className="text-white/50 hover:text-white transition text-sm px-6 py-3">
  смотреть альбомы →
</Link>
        </div>
      </section>

      {/* Stats */}
      <section className="border-t border-white/10 grid grid-cols-3 divide-x divide-white/10">
        {[
          { num: "10к+", label: "альбомов" },
          { num: "500+", label: "пользователей" },
          { num: "50к+", label: "оценок" },
        ].map((s) => (
          <div key={s.label} className="flex flex-col items-center py-8 gap-1">
            <span className="text-2xl font-semibold">{s.num}</span>
            <span className="text-sm text-white/40">{s.label}</span>
          </div>
        ))}
      </section>

    </main>
  )
}