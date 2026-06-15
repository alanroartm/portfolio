'use client'

import { use, useEffect, useRef, useState } from 'react'
import Breadcrumb from '../../../../components/Breadcrumb'

const skillsData = {
  en: [
    'English', 'Spanish', 'AutoCAD', 'Inventor', 'Microcontrollers',
    'Arduino', 'Circuit Design', 'Python', 'Javascript', 'C++', 'HTML',
    'CSS', 'Photography', 'Teamwork', 'Leadership', 'Planning',
    'Detail-Oriented', 'Adaptable', 'Communicator', 'Organized'
  ],
  es: [
    'Inglés', 'Español', 'AutoCAD', 'Inventor', 'Microcontroladores',
    'Arduino', 'Diseño de Circuitos', 'Python', 'Javascript', 'C++', 'HTML',
    'CSS', 'Fotografía', 'Trabajo en Equipo', 'Liderazgo', 'Planificación',
    'Detallista', 'Adaptable', 'Comunicador', 'Organizado'
  ]
}

const ITEM_W = 160
const ITEM_H = 36
const FONT_SIZE = '1rem'
const DROP_INTERVAL = 600

export default function SkillsPage({ params }) {
  const { locale } = use(params)
  const list = skillsData[locale] || skillsData.en

  const arenaRef = useRef(null)
  const engineRef = useRef(null)
  const runnerRef = useRef(null)
  const intervalRef = useRef(null)
  const queueRef = useRef([])
  const bodiesRef = useRef([])

  const [items, setItems] = useState([])

  useEffect(() => {
    let Matter
    let mounted = true

    async function init() {
      Matter = await import('matter-js')
      const { Engine, Runner, Bodies, Body, Composite, Events } = Matter

      const arena = arenaRef.current
      if (!arena || !mounted) return

      const W = arena.offsetWidth
      const H = arena.offsetHeight
      const leftEdge = W * 0.15
      const rightEdge = W * 0.85

      // Create engine
      const engine = Engine.create({ gravity: { y: 0.5 } })
      engineRef.current = engine

      // Ground
      const ground = Bodies.rectangle(W / 2, H - 10, W * 2, 20, {
        isStatic: true, label: 'ground'
      })

      // Left wall
      const leftWall = Bodies.rectangle(leftEdge - 10, H / 2, 20, H * 2, {
        isStatic: true, label: 'wall'
      })

      // Right wall
      const rightWall = Bodies.rectangle(rightEdge + 10, H / 2, 20, H * 2, {
        isStatic: true, label: 'wall'
      })

      Composite.add(engine.world, [ground, leftWall, rightWall])

      // Runner
      const runner = Runner.create()
      runnerRef.current = runner
      Runner.run(runner, engine)

      // Drop items one by one
      queueRef.current = [...list]
      bodiesRef.current = []

      intervalRef.current = setInterval(() => {
        if (!mounted) return
        if (queueRef.current.length === 0) {
          clearInterval(intervalRef.current)
          return
        }

        const text = queueRef.current.shift()
        const x = leftEdge + Math.random() * (rightEdge - leftEdge - ITEM_W)
        const body = Bodies.rectangle(x, -ITEM_H, ITEM_W, ITEM_H, {
          restitution: 0.3,
          friction: 0.8,
          frictionAir: 0.01,
          label: text,
          chamfer: { radius: 0 },
        })

        Composite.add(engine.world, body)
        bodiesRef.current.push(body)
      }, DROP_INTERVAL)

      // Render loop — sync physics bodies to React state
      let rafId
      function renderLoop() {
        if (!mounted) return
        const state = bodiesRef.current.map((b) => ({
          id: b.id,
          text: b.label,
          x: b.position.x - ITEM_W / 2,
          y: b.position.y - ITEM_H / 2,
          angle: b.angle,
        }))
        setItems(state)
        rafId = requestAnimationFrame(renderLoop)
      }
      renderLoop()

      return () => {
        cancelAnimationFrame(rafId)
      }
    }

    const cleanup = init()

    return () => {
      mounted = false
      clearInterval(intervalRef.current)
      if (runnerRef.current && engineRef.current) {
        import('matter-js').then(({ Runner, Engine }) => {
          Runner.stop(runnerRef.current)
          Engine.clear(engineRef.current)
        })
      }
      cleanup?.then?.(fn => fn?.())
    }
  }, [locale])

  return (
    <main
      className="min-h-screen flex flex-col px-6 py-8 gap-4"
      style={{ overflow: 'hidden' }}
    >
      <Breadcrumb crumbs={[
        { label: 'Home', href: `/${locale}` },
        { label: locale === 'en' ? 'Skills' : 'Habilidades', href: `/${locale}/skills` },
      ]} />

      <h1 style={{
        fontFamily: "'Press Start 2P', monospace",
        fontSize: '0.9rem',
        lineHeight: '1.8rem'
      }}>
        {locale === 'en' ? 'Skills' : 'Habilidades'}
      </h1>

      {/* Arena */}
      <div
        ref={arenaRef}
        style={{
          position: 'relative',
          flex: 1,
          minHeight: '70vh',
          overflow: 'hidden',
        }}
      >
        {/* Base line */}
        <div style={{
          position: 'absolute',
          bottom: '10px',
          left: '15%',
          right: '15%',
          height: '2px',
          background: 'currentColor',
          zIndex: 1,
        }} />

        {/* Physics items */}
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              position: 'absolute',
              left: `${item.x}px`,
              top: `${item.y}px`,
              width: `${ITEM_W}px`,
              height: `${ITEM_H}px`,
              transform: `rotate(${item.angle}rad)`,
              fontFamily: "'Press Start 2P', monospace",
              fontSize: FONT_SIZE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              whiteSpace: 'nowrap',
              background: 'var(--box-bg)',
              userSelect: 'none',
            }}
          >
            {item.text}
          </div>
        ))}
      </div>
    </main>
  )
}