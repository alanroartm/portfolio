'use client'

import Link from 'next/link'

export default function Breadcrumb({ crumbs }) {
  return (
    <nav style={{
      fontFamily: "'Press Start 2P', monospace",
      fontSize: '0.5rem',
      padding: '1rem 0',
    }}>
      <ol style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
        {crumbs.map((crumb, index) => (
          <li key={index} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            {index < crumbs.length - 1 ? (
              <>
                <Link href={crumb.href} style={{ textTransform: 'uppercase' }}>
                  {crumb.label}
                </Link>
                <span style={{ opacity: 0.5 }}>{'>'}</span>
              </>
            ) : (
              <span style={{ textTransform: 'uppercase', opacity: 0.5 }}>{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}