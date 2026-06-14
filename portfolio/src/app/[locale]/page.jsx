'use client'

import { use } from 'react'
import Link from 'next/link'

const translations = {
  en: {
    title:'Alan Roar Torres Morales',
    subtitle:'Mecatronics Engineering Portfolio',
    projects: 'Projects',
    skills: 'Skills',
    about: 'About',
    contact: 'Contact',
  },
  es: {
    title:'Alan Roar Torres Morales',
    subtitle:'Portafolio de Ingeniería Mecatrónica',
    projects: 'Proyectos',
    skills: 'Habilidades',
    about: 'Sobre Mí',
    contact: 'Contacto',
  }
}

export default function Home({ params }) {
  const { locale } = use(params)
  const t = translations[locale] || translations.en

  const links = [
    { label: t.projects, href: `/${locale}/projects` },
    { label: t.skills, href: `/${locale}/skills` },
    { label: t.about, href: `/${locale}/about` },
    { label: t.contact, href: `/${locale}/contact` },
  ]

  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-12 px-6">
      {/* Title */}
      <div className="text-center flex flex-col gap-4">
        <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '1.2rem', lineHeight: '2rem' }}>
          {t.title}
        </h1>
        <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '1.2rem', lineHeight: '2rem'}}>
          {t.subtitle}
        </h1>
      </div>

      {/* Nav Links */}
      <nav className="flex flex-col items-center gap-4 w-full max-w-xs">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '0.65rem',
              padding: '1rem',
              width: '100%',
              textAlign: 'center',
              textTransform: 'uppercase',
              border: 'none',
              display: 'block',
            }}
            className="pixel-link"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </main>
  )
}