'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumb from '../../../../components/Breadcrumb'

const translations = {
  en: {
    title: 'About',
    resume: 'resume.pdf',
    bio: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.`,
    contact: 'Contact >',
  },
  es: {
    title: 'Sobre Mí',
    resume: 'cv.pdf',
    bio: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.`,
    contact: 'Contacto >',
  }
}

export default function AboutPage({ params }) {
  const { locale } = use(params)
  const t = translations[locale] || translations.en

  return (
    <main className="min-h-screen flex flex-col py-8 gap-8 w-full" style={{ paddingLeft: '2%', paddingRight: '2%' }}>

      <Breadcrumb crumbs={[
        { label: 'Home', href: `/${locale}` },
        { label: t.title, href: `/${locale}/about` },
      ]} />

      <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.9rem', lineHeight: '1.8rem' }}>
        {t.title}
      </h1>

      {/* Resume Link */}
      <a
        href="/resume-Alan_Roar_Torres_Morales.pdf"
        target="_blank"
        rel="noopener noreferrer"
        style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '0.55rem',
          textDecoration: 'underline',
          textUnderlineOffset: '4px',
          alignSelf: 'flex-start',
        }}
      >
        {t.resume}
      </a>

      {/* Bio with portrait */}
      <div style={{ position: 'relative' }}>
        {/* Portrait floated right */}
        <div
          className="pixel-border"
          style={{
            float: 'right',
            marginLeft: '1.5rem',
            marginBottom: '1rem',
            width: '200px',
            height: '250px',
            position: 'relative',
            flexShrink: 0,
          }}
        >
          <Image
            src="/images/about-portrait.jpg"
            alt="Portrait"
            fill
            style={{ objectFit: 'cover', imageRendering: 'pixelated' }}
          />
        </div>

        {/* Bio text wraps around image */}
        <p style={{
          fontFamily: "'Silkscreen', monospace",
          fontSize: '0.75rem',
          lineHeight: '1.8rem',
        }}>
          {t.bio}
        </p>

        {/* Clear float */}
        <div style={{ clear: 'both' }} />
      </div>
{/* Contact Button */}
      <Link
        href={`/${locale}/contact`}
        className="pixel-btn"
        style={{
          alignSelf: 'flex-end',
          fontFamily: "'Press Start 2P', monospace",
          fontSize: '0.55rem',
        }}
      >
        {t.contact}
      </Link>
      {/* Landscape Images */}
      <div className="flex gap-4 w-full">
        <div
          className="pixel-border"
          style={{ position: 'relative', width: '50%', aspectRatio: '16/9' }}
        >
          <Image
            src="/images/about-landscape-1.jpg"
            alt="About image 1"
            fill
            style={{ objectFit: 'cover', imageRendering: 'pixelated' }}
          />
        </div>
        <div
          className="pixel-border"
          style={{ position: 'relative', width: '50%', aspectRatio: '16/9' }}
        >
          <Image
            src="/images/about-landscape-2.jpg"
            alt="About image 2"
            fill
            style={{ objectFit: 'cover', imageRendering: 'pixelated' }}
          />
        </div>
      </div>

      

    </main>
  )
}