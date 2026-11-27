'use client'

import { useEffect, useRef } from 'react'
import { LOGO_SHAPES } from './Logo'

// Logotipo interativo: cada peça das letras é empurrada pelo mouse (ou pelo dedo),
// gira um pouco e puxa as peças vizinhas, como se estivessem presas por elásticos.
// Quando o cursor sai, tudo volta ao lugar.

type Pt = { x: number; y: number }

const PAD = 60
const VIEW = `${-PAD} ${-PAD} ${832 + PAD * 2} ${210 + PAD * 2}`

const pieces = LOGO_SHAPES.map((pts) => {
  const v = pts.split(' ').map((p) => {
    const [x, y] = p.split(',').map(Number)
    return { x, y }
  })
  const c = v.reduce((a, b) => ({ x: a.x + b.x / v.length, y: a.y + b.y / v.length }), { x: 0, y: 0 })
  return { pts, c }
})

// Pares de peças vizinhas (ligadas por "elásticos").
const links: [number, number, number][] = []
for (let i = 0; i < pieces.length; i++) {
  for (let j = i + 1; j < pieces.length; j++) {
    const d = Math.hypot(pieces[i].c.x - pieces[j].c.x, pieces[i].c.y - pieces[j].c.y)
    if (d < 190) links.push([i, j, d])
  }
}

// Ajustes da física
const RADIUS = 170 // alcance do cursor (unidades do desenho)
const PUSH = 4.2 // força de empurrão
const DRAG = 0.22 // quanto o movimento do mouse arrasta as peças
const HOME = 0.018 // força que leva cada peça de volta ao lugar
const LINK = 0.03 // força dos elásticos entre vizinhas
const DAMP = 0.86 // atrito
const SPIN = 0.0035 // quanto as peças giram

export function LogoInteractive({ className }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null)
  const polyRefs = useRef<(SVGPolygonElement | null)[]>([])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const n = pieces.length
    const p: Pt[] = pieces.map(() => ({ x: 0, y: 0 }))
    const v: Pt[] = pieces.map(() => ({ x: 0, y: 0 }))
    const a = new Array(n).fill(0)
    const w = new Array(n).fill(0)

    // Entrada: as peças chegam espalhadas e se encaixam.
    if (!reduce) {
      pieces.forEach((pc, i) => {
        const ang = Math.random() * Math.PI * 2
        const dist = 260 + Math.random() * 220
        p[i] = { x: Math.cos(ang) * dist, y: Math.sin(ang) * dist * 0.6 }
        a[i] = (Math.random() - 0.5) * 70
      })
    }

    let mouse: Pt | null = null
    let last: Pt | null = null
    let mv: Pt = { x: 0, y: 0 }
    let raf = 0
    let running = false

    const toSvg = (cx: number, cy: number): Pt | null => {
      const m = svg.getScreenCTM()
      if (!m) return null
      const pt = new DOMPoint(cx, cy).matrixTransform(m.inverse())
      return { x: pt.x, y: pt.y }
    }

    const draw = () => {
      for (let i = 0; i < n; i++) {
        const el = polyRefs.current[i]
        if (!el) continue
        const { c } = pieces[i]
        el.setAttribute(
          'transform',
          `translate(${p[i].x.toFixed(2)} ${p[i].y.toFixed(2)}) rotate(${a[i].toFixed(2)} ${c.x} ${c.y})`
        )
      }
    }

    const step = () => {
      // Cursor: empurra e arrasta as peças próximas
      if (mouse) {
        for (let i = 0; i < n; i++) {
          const cx = pieces[i].c.x + p[i].x
          const cy = pieces[i].c.y + p[i].y
          const dx = cx - mouse.x
          const dy = cy - mouse.y
          const d = Math.hypot(dx, dy) || 1
          if (d < RADIUS) {
            const f = (1 - d / RADIUS) ** 2
            v[i].x += (dx / d) * f * PUSH + mv.x * f * DRAG
            v[i].y += (dy / d) * f * PUSH + mv.y * f * DRAG
            w[i] += ((dx * mv.y - dy * mv.x) / d) * f * SPIN * 10
          }
        }
      }
      // Elásticos entre vizinhas: quando uma se move, puxa ou empurra as outras
      for (const [i, j, rest] of links) {
        const dx = pieces[j].c.x + p[j].x - (pieces[i].c.x + p[i].x)
        const dy = pieces[j].c.y + p[j].y - (pieces[i].c.y + p[i].y)
        const d = Math.hypot(dx, dy) || 1
        const f = (d - rest) * LINK
        const fx = (dx / d) * f
        const fy = (dy / d) * f
        v[i].x += fx
        v[i].y += fy
        v[j].x -= fx
        v[j].y -= fy
      }
      let energy = 0
      for (let i = 0; i < n; i++) {
        v[i].x = (v[i].x - p[i].x * HOME) * DAMP
        v[i].y = (v[i].y - p[i].y * HOME) * DAMP
        w[i] = (w[i] - a[i] * HOME * 1.4) * DAMP
        p[i].x += v[i].x
        p[i].y += v[i].y
        a[i] += w[i]
        energy += Math.abs(p[i].x) + Math.abs(p[i].y) + Math.abs(a[i]) + Math.abs(v[i].x) + Math.abs(v[i].y)
      }
      mv = { x: mv.x * 0.6, y: mv.y * 0.6 }
      draw()
      // Para o laço quando tudo está parado (economiza bateria)
      if (energy < 0.05 && !mouse) {
        running = false
        for (let i = 0; i < n; i++) {
          p[i] = { x: 0, y: 0 }
          a[i] = 0
        }
        draw()
        return
      }
      raf = requestAnimationFrame(step)
    }

    const wake = () => {
      if (!running) {
        running = true
        raf = requestAnimationFrame(step)
      }
    }

    const onMove = (e: PointerEvent) => {
      const pt = toSvg(e.clientX, e.clientY)
      if (!pt) return
      if (last) mv = { x: pt.x - last.x, y: pt.y - last.y }
      last = pt
      mouse = pt
      wake()
    }
    const onLeave = () => {
      mouse = null
      last = null
    }

    const area = svg.closest('section') ?? svg
    if (!reduce) {
      area.addEventListener('pointermove', onMove as EventListener)
      area.addEventListener('pointerleave', onLeave)
      area.addEventListener('pointerup', onLeave)
      area.addEventListener('pointercancel', onLeave)
    }
    draw()
    if (!reduce) wake()

    return () => {
      cancelAnimationFrame(raf)
      area.removeEventListener('pointermove', onMove as EventListener)
      area.removeEventListener('pointerleave', onLeave)
      area.removeEventListener('pointerup', onLeave)
      area.removeEventListener('pointercancel', onLeave)
    }
  }, [])

  return (
    <svg
      ref={svgRef}
      viewBox={VIEW}
      className={className}
      role="img"
      aria-label="Ponte"
      fill="currentColor"
      style={{ overflow: 'visible' }}
    >
      {pieces.map((pc, i) => (
        <polygon
          key={pc.pts}
          ref={(el) => {
            polyRefs.current[i] = el
          }}
          points={pc.pts}
        />
      ))}
    </svg>
  )
}
