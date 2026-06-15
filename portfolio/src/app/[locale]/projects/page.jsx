'use client'

import { use, useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Breadcrumb from '../../../../components/Breadcrumb'
import { projects } from '../../../../data/projects'

const translations = {
  en: { title: 'Projects', prev: '< PREV', next: 'NEXT >' },
  es: { title: 'Proyectos', prev: '< ANT', next: 'SIG >' },
}

export default function ProjectsPage({ params }) {
  const { locale } = use(params)
  const t = translations[locale] || translations.en
  const [current, setCurrent] = useState(0)

  function prev() {
    setCurrent((i) => (i === 0 ? projects.length - 1 : i - 1))
  }

  function next() {
    setCurrent((i) => (i === projects.length - 1 ? 0 : i + 1))
  }

  const project = projects[current]
  const p = project[locale] || project.en

  return (
    <main className="min-h-screen flex flex-col py-8 gap-8" style={{ paddingLeft: '2%', paddingRight: '2%' }}>
      <Breadcrumb crumbs={[
  { label: 'Home', href: `/${locale}` },
  { label: t.title, href: `/${locale}/projects` },
]} />
{/* Carousel */}
<div className="w-full flex flex-col items-center">
  <div className="pixel-border w-full" style={{ maxWidth: '800px' }}>

        <div className="pixel-border w-full">

  {/* Clickable Image */}
  <Link href={`/${locale}/projects/${project.slug}`}>
    <div style={{
      width: '100%',
      aspectRatio: '16/9',
      background: '#333',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      cursor: 'crosshair',
      borderBottom: '2px solid currentColor',
    }}>
      <Image
        src={project.coverImage}
        alt={p.title}
        width={800}
        height={450}
        style={{ width: '100%', height: '100%', objectFit: 'cover', imageRendering: 'pixelated' }}
      />
    </div>
  </Link>

  {/* Info */}
  <div className="p-4 flex flex-col gap-3">
    <h2 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.7rem' }}>
         {p.title}
    </h2>
    <p style={{ fontFamily: "'Silkscreen', monospace", fontSize: '0.75rem', opacity: 0.7 }}>
        {p.summary}
    </p>
    <div className="flex flex-wrap gap-2">
      {project.tags.map((tag) => (
        <span
          key={tag}
          className="pixel-border"
          style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.4rem', padding: '0.3rem 0.5rem' }}
        >
          {tag}
        </span>
      ))}
    </div>
  </div>


        <div className="flex items-center gap-8 w-full justify-between">
          <button onClick={prev} className="pixel-btn">{t.prev}</button>
          <span style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.5rem'}}>
            {current + 1} / {projects.length}
          </span>
          <button onClick={next} className="pixel-btn">{t.next}</button>
        </div>
    </div>
      </div>
</div>
    </main>
  )
}