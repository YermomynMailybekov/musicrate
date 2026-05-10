import type { Metadata } from "next"
import Link from "next/link"
import "./globals.css"
import AuthButton from "./AuthButton"
import Providers from "./providers"

export const metadata: Metadata = {
  title: "musicrate",
  description: "оценивай музыку, находи своих",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body>
        <Providers>
          <nav className="sticky top-0 backdrop-blur-md bg-black/50 z-50 border-b border-white/10">
            <div className="flex items-center justify-between px-8 py-5 max-w-3xl mx-auto">
              <Link href="/" className="text-lg font-semibold tracking-tight hover:text-white/70 transition">
                musicrate
              </Link>
              <div className="flex items-center gap-6">
                <Link href="/albums" className="text-sm text-white/50 hover:text-white transition">
                  альбомы
                </Link>
                <Link href="/users" className="text-sm text-white/50 hover:text-white transition">
                  люди
                </Link>
                <Link href="/charts" className="text-sm text-white/50 hover:text-white transition">
  чарт
</Link>
<Link href="/search" className="text-sm text-white/50 hover:text-white transition">
  поиск
</Link>
                <AuthButton />
              </div>
            </div>
          </nav>
          {children}
        </Providers>
      </body>
    </html>
  )
}
