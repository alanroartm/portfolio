'use client'

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { usePathname, useRouter } from 'next/navigation'

export default function Navbar({ locale }) {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const router = useRouter()

  function toggleLocale() {
    const nextLocale = locale === 'en' ? 'es' : 'en'
    const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`)
    router.push(newPath)
  }

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  return (
    <header>
      <nav
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '0.55 rem',
          borderBottom: '1px solid currentColor',
        }}
        className="w-full px-6 py-4 flex items-center justify-between"
      >
        {/* Left — Language Toggle */}
        <button
          onClick={toggleLocale}
          className="pixel-btn"
          style={{ fontSize: '0.55rem', padding: '0.4rem 0.75rem' }}
        >
          {locale === 'en' ? 'ES' : 'EN'}
        </button>

        {/* Center — Initials */}
        <Link
          href={`/${locale}`}
          style={{ fontSize: '2.1rem', letterSpacing: '0.1em' }}
          className="uppercase"
        >
          AR
        </Link>

        {/* Right — Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="pixel-btn"
          style={{ fontSize: '0.9rem', padding: '0.3rem 0.75rem' }}
          suppressHydrationWarning
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </nav>
    </header>
  )
}