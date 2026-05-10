import SearchClient from "./SearchClient"

export default function SearchPage() {
  return (
    <main className="min-h-screen px-8 py-12 max-w-3xl mx-auto">
      <div className="mb-10">
        <p className="text-white/30 text-xs mb-2 tracking-widest uppercase">поиск</p>
        <h1 className="text-4xl font-semibold">найти альбом</h1>
        <p className="text-white/40 text-sm mt-2">ищи любой альбом и оценивай</p>
      </div>
      <SearchClient />
    </main>
  )
}