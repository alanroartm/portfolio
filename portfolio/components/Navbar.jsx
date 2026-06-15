'use client'

import Link from 'next/link'
import { useTheme } from 'next-themes'
import { usePathname, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'

export default function Navbar({ locale }) {
  const { theme, setTheme } = useTheme()
  const pathname = usePathname()
  const router = useRouter()
  const [menuOpen, setMenuOpen] = useState(false)

  const isHome = pathname === `/${locale}` || pathname === `/${locale}/`

  function toggleLocale() {
    const nextLocale = locale === 'en' ? 'es' : 'en'
    const newPath = pathname.replace(`/${locale}`, `/${nextLocale}`)
    router.push(newPath)
  }

  function toggleTheme() {
    setTheme(theme === 'dark' ? 'light' : 'dark')
  }

  function closeMenu() {
    setMenuOpen(false)
  }

  {/*comet animation */}
  const [showComet, setShowComet] = useState(false)

useEffect(() => {
  function triggerComet() {
    setShowComet(true)
    setTimeout(() => setShowComet(false), 1600)
  }

  // First trigger after 3 seconds, then every 20 seconds
  const initial = setTimeout(() => {
    triggerComet()
    const interval = setInterval(triggerComet, 20000)
    return () => clearInterval(interval)
  }, 3000)

  return () => clearTimeout(initial)
}, [])

  const translations = {
    en: {
      projects: 'Projects',
      skills: 'Skills',
      about: 'About',
      contact: 'Contact',
    },
    es: {
      projects: 'Proyectos',
      skills: 'Habilidades',
      about: 'Sobre Mí',
      contact: 'Contacto',
    }
  }

  const t = translations[locale] || translations.en

  const links = [
    { label: t.projects, href: `/${locale}/projects` },
    { label: t.skills, href: `/${locale}/skills` },
    { label: t.about, href: `/${locale}/about` },
    { label: t.contact, href: `/${locale}/contact` },
  ]

  return (
    <header style={{ position: 'relative', zIndex: 50 }}>
      <nav
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '0.55rem',
          borderBottom: '2px solid currentColor',
          paddingLeft: '2 rem',
          paddingRight: '2 rem',
        }}
        className="w-full py-4 flex items-center justify-between"
      >
        {/* Left */}
        {isHome ? (
          <button
            onClick={toggleLocale}
            className="pixel-btn"
            style={{ fontSize: '0.55rem', padding: '0.4rem 0.75rem' }}
          >
            {locale === 'en' ? 'ES' : 'EN'}
          </button>
        ) : (
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
                fontSize: '2rem',
                padding: '0.2rem 0.6rem',
                lineHeight: 1,
                background: 'transparent',
                border: 'none',
                color: 'currentColor',
                cursor: 'crosshair',
                fontFamily: "'Press Start 2P', monospace",
            }}>
            {menuOpen ? '✕' : '≡'}
          </button>
        )}

        {/* Center — Initials */}
<div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
  <Link
    href={`/${locale}`}
    style={{ fontSize: '2.5rem', letterSpacing: '0.1em' }}
    className="uppercase"
  >
    AR
  </Link>
  {showComet && <div className="comet" />}
</div>

        {/* Right — Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="pixel-btn"
          style={{ fontSize: '0.9rem', padding: '0.3rem 0.6rem' }}
          suppressHydrationWarning
        >
          {theme === 'dark' ? '☀' : '☾'}
        </button>
      </nav>
{/* Invisible overlay to close menu when clicking outside */}
{menuOpen && (
  <div
    onClick={closeMenu}
    style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: 40,
      background: 'transparent',
    }}
  />
)}
      {/* Dropdown Menu */}
      {menuOpen && (
        <div
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            borderBottom: '2px solid currentColor',
            fontFamily: "'Press Start 2P', monospace",
            fontSize: '0.55rem',
            zIndex: 50,
          }}
          className="flex flex-col"
        >
          {/* Nav Links */}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={closeMenu}
              style={{
                padding: '1rem 1.5rem',
                textTransform: 'uppercase',
                borderBottom: '1px solid currentColor',
                display: 'block',
              }}
              className="pixel-link"
            >
              {link.label}
            </Link>
          ))}

          {/* Divider + Language Toggle */}
          <button
            onClick={() => { toggleLocale(); closeMenu() }}
            style={{
              padding: '1rem 1.5rem',
              textTransform: 'uppercase',
              textAlign: 'left',
              background: 'transparent',
              color: 'currentColor',
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '0.55rem',
              cursor: 'crosshair',
              border: 'none',
            }}
            className="pixel-link"
          >
            {locale === 'en' ? 'ES' : 'EN'}
          </button>
        </div>
      )}
    </header>
  )
}