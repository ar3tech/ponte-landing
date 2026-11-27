'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Formas soltas do sistema gráfico: polígonos que se sobrepõem e a trama de pontos.
type Shape = {
  points: string
  color: string
  opacity?: number
  delay?: number
}

export function ShapeCluster({
  shapes,
  viewBox,
  className,
}: {
  shapes: Shape[]
  viewBox: string
  className?: string
}) {
  const reduce = useReducedMotion()
  return (
    <svg viewBox={viewBox} className={className} aria-hidden="true" style={{ overflow: 'visible' }}>
      {shapes.map((s, i) => (
        <motion.polygon
          key={i}
          points={s.points}
          fill={s.color}
          style={{ transformBox: 'fill-box', transformOrigin: 'center' }}
          initial={reduce ? { opacity: s.opacity ?? 1 } : { opacity: 0, y: 40, rotate: -8 }}
          whileInView={{ opacity: s.opacity ?? 1, y: 0, rotate: 0 }}
          viewport={{ once: true, margin: '-10%' }}
          transition={{ duration: 1.1, delay: s.delay ?? i * 0.12, ease: [0.22, 1, 0.36, 1] }}
        />
      ))}
    </svg>
  )
}

// Trama de pontos (halftone) que cresce de cima para baixo, recortada num quadrilátero.
export function Halftone({ className, color = '#38241F', id = 'ht' }: { className?: string; color?: string; id?: string }) {
  const cols = 22
  const rows = 16
  const dots = []
  for (let r = 0; r < rows; r++) {
    const radius = 1.4 + (r / (rows - 1)) * 6.2
    for (let c = 0; c < cols; c++) {
      dots.push(<circle key={`${r}-${c}`} cx={10 + c * 18} cy={10 + r * 18} r={radius} />)
    }
  }
  return (
    <svg viewBox="0 0 400 300" className={className} aria-hidden="true" fill={color}>
      <defs>
        <clipPath id={id}>
          <polygon points="0,60 400,0 392,250 4,300" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${id})`}>{dots}</g>
    </svg>
  )
}
