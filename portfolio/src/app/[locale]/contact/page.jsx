'use client'

import { use } from 'react'
import Breadcrumb from '../../../../components/Breadcrumb'
import { contact } from '../../../../data/contact'

const translations = {
  en: {
    title: 'Contact',
    email1: 'Main Email',
    email2: 'Alt Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  },
  es: {
    title: 'Contacto',
    email1: 'Correo Principal',
    email2: 'Correo Alternativo',
    linkedin: 'LinkedIn',
    github: 'GitHub',
  }
}

const asciiArt = ``

export default function ContactPage({ params }) {
  const { locale } = use(params)
  const t = translations[locale] || translations.en

  const links = [
    { label: t.email1, href: `mailto:${contact.email1}` },
    { label: t.email2, href: `mailto:${contact.email2}` },
    { label: t.linkedin, href: contact.linkedin },
    { label: t.github, href: contact.github },
  ]

  return (
   <main className="min-h-screen flex flex-col py-8 gap-8 w-full" style={{ paddingLeft: '2%', paddingRight: '2%' }}>


      <Breadcrumb crumbs={[
        { label: 'Home', href: `/${locale}` },
        { label: t.title, href: `/${locale}/contact` },
      ]} />

      <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.9rem', lineHeight: '1.8rem' }}>
        {t.title}
      </h1>

      {/* Links */}
      <div className="flex flex-col gap-4 w-full items-start">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.href.startsWith('mailto') ? '_self' : '_blank'}
            rel="noopener noreferrer"
            style={{
              fontFamily: "'Press Start 2P', monospace",
              fontSize: '0.55rem',
              textDecoration: 'underline',
              textUnderlineOffset: '4px',
            }}
          >
            {link.label}
          </a>
        ))}
      </div>

      {/* ASCII Art */}
       <pre style={{
        fontFamily: "'Silkscreen', monospace",
        fontSize: '1.4rem',
        lineHeight: '2 rem',
        textAlign: 'center',
        marginTop: '2rem',
      }}>
        {asciiArt}
      </pre>

    </main>
  )
}