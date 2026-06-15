'use client'

import { use } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import Breadcrumb from '../../../../../components/Breadcrumb'
import { projects } from '../../../../../data/projects'

const translations = {
  en: {
    projects: 'Projects',
    notFound: 'Project not found',
    back: '< Back',
    links: 'Links',
    github: 'GitHub',
    report: 'Report',
  },
  es: {
    projects: 'Proyectos',
    notFound: 'Proyecto no encontrado',
    back: '< Volver',
    links: 'Enlaces',
    github: 'GitHub',
    report: 'Informe',
  }
}

export default function ProjectDetail({ params }) {
  const { locale, slug } = use(params)
  const t = translations[locale] || translations.en
  const project = projects.find((p) => p.slug === slug)
  const p = project?.[locale] || project?.en
  if (!project) {
    return (
      <main className="min-h-screen flex flex-col py-8 gap-8" style={{ paddingLeft: '2%', paddingRight: '2%' }}>
        <Breadcrumb crumbs={[
          { label: 'Home', href: `/${locale}` },
          { label: t.projects, href: `/${locale}/projects` },
          { label: '404', href: '#' },
        ]} />
        <p style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.6rem' }}>
          {t.notFound}
        </p>
      </main>
    )
  }

  return (
    <main className="min-h-screen flex flex-col py-8 gap-8 w-full" style={{ paddingLeft: '2%', paddingRight: '2%' }}>

      <Breadcrumb crumbs={[
        { label: 'Home', href: `/${locale}` },
        { label: t.projects, href: `/${locale}/projects` },
        { label: p.title, href: `/${locale}/projects/${slug}` },      ]} />

      {/* Title */}
      <h1 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.9rem', lineHeight: '1.8rem' }}>
        {project.title}
      </h1>

      {/* Tags */}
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

      {/* Cover Image */}
      <div style={{ maxWidth: '800px', width: '100%' }}>
  <div className="pixel-border w-full" style={{ aspectRatio: '16/9', position: 'relative' }}>
    <Image
      src={project.coverImage}
      alt={p.title}
      fill
      style={{ objectFit: 'cover', imageRendering: 'pixelated' }}
    />
  </div>
</div>

      {/* Description */}
      <p style={{ fontFamily: "'Silkscreen', monospace", fontSize: '0.8rem', lineHeight: '1.8rem'}}>
        {p.description}
      </p>

      {/* Extra Images */}
      {project.images && project.images.length > 0 && (
        <div className="flex flex-col gap-4">
          {project.images.map((img, i) => (
            <div key={i} className="pixel-border w-full" style={{ aspectRatio: '16/9', position: 'relative' }}>
              <Image
                src={img}
                alt={`${project.title} ${i + 1}`}
                fill
                style={{ objectFit: 'cover', imageRendering: 'pixelated' }}
              />
            </div>
          ))}
        </div>
      )}

      {/* Links */}
      {(project.links.github || project.links.report) && (
        <div className="flex flex-col gap-3">
          <h2 style={{ fontFamily: "'Press Start 2P', monospace", fontSize: '0.6rem' }}>
            {t.links}
          </h2>
          <div className="flex gap-4">
            {project.links.github && (
              <a href={project.links.github} target="_blank" rel="noopener noreferrer" className="pixel-btn">
                {t.github}
              </a>
            )}
            {project.links.report && (
              <a href={project.links.report} target="_blank" rel="noopener noreferrer" className="pixel-btn">
                {t.report}
              </a>
            )}
          </div>
        </div>
      )}

      {/* Back */}
      <Link href={`/${locale}/projects`} className="pixel-btn" style={{ alignSelf: 'flex-start' }}>
        {t.back}
      </Link>

    </main>
  )
}