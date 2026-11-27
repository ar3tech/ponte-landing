'use client'

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTime,
  useTransform,
  type MotionValue,
} from 'framer-motion'
import { useEffect, useRef } from 'react'
import { LOGO_SHAPES } from './Logo'

// Abertura: logo grande no centro. As peças "respiram" devagar, acompanham o mouse
// com suavidade (cada uma numa profundidade diferente) e, conforme a página rola,
// se desmontam aos poucos, como formas soltas do sistema gráfico.

const PAD = 40
const VIEW = `${-PAD} ${-PAD} ${832 + PAD * 2} ${210 + PAD * 2}`
const CENTER = { x: 416, y: 105 }

// Valores fixos (sem aleatório) para o desenho ser igual no servidor e no navegador.
const pieces = LOGO_SHAPES.map((pts, i) => {
  const v = pts.split(' ').map((p) => p.split(',').map(Number))
  const cx = v.reduce((s, [x]) => s + x, 0) / v.length
  const cy = v.reduce((s, [, y]) => s + y, 0) / v.length
  const dx = cx - CENTER.x
  const dy = cy - CENTER.y
  const len = Math.hypot(dx, dy) || 1
  const wobble = Math.sin(i * 2.3) // -1..1, varia por peça
  return {
    pts,
    depth: 0.55 + ((i * 37) % 10) / 10, // 0.55 a 1.45
    phase: i * 1.7,
    // para onde a peça vai ao rolar a página
    spread: { x: (dx / len) * (180 + Math.abs(wobble) * 160), y: (dy / len) * 120 + wobble * 140 - 60 },
    spin: wobble * 38,
  }
})

function Piece({
  p,
  mx,
  my,
  progress,
  time,
  still,
}: {
  p: (typeof pieces)[number]
  mx: MotionValue<number>
  my: MotionValue<number>
  progress: MotionValue<number>
  time: MotionValue<number>
  still: boolean
}) {
  const x = useTransform([mx, progress, time] as MotionValue[], ([m, s, t]: number[]) =>
    still ? 0 : m * 22 * p.depth + s * p.spread.x + Math.sin(t / 1400 + p.phase) * 3
  )
  const y = useTransform([my, progress, time] as MotionValue[], ([m, s, t]: number[]) =>
    still ? 0 : m * 14 * p.depth + s * p.spread.y + Math.cos(t / 1700 + p.phase) * 4
  )
  const rotate = useTransform([mx, progress, time] as MotionValue[], ([m, s, t]: number[]) =>
    still ? 0 : m * 4 * p.depth + s * p.spin + Math.sin(t / 2100 + p.phase) * 1.6
  )
  return (
    <motion.polygon
      points={p.pts}
      style={{ x, y, rotate, transformBox: 'fill-box', transformOrigin: 'center' }}
    />
  )
}

export function HeroLogo({ tagline }: { tagline: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion() ?? false

  // Mouse: posição normalizada (-1 a 1), suavizada por molas
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const mx = useSpring(rawX, { stiffness: 40, damping: 18, mass: 1 })
  const my = useSpring(rawY, { stiffness: 40, damping: 18, mass: 1 })

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      rawX.set((e.clientX / window.innerWidth) * 2 - 1)
      rawY.set((e.clientY / window.innerHeight) * 2 - 1)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduce, rawX, rawY])

  // Rolagem: 0 quando a abertura está inteira na tela, 1 quando termina
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const time = useTime()

  const taglineOpacity = useTransform(progress, [0, 0.35], [1, 0])
  const taglineY = useTransform(progress, [0, 0.35], [0, -30])
  const logoScale = useTransform(progress, [0, 1], [1, 0.82])
  const hintOpacity = useTransform(progress, [0, 0.1], [1, 0])

  return (
    <div ref={ref} className="relative h-[180svh]">
      <div className="sticky top-0 flex h-[100svh] flex-col items-center justify-center overflow-hidden px-6">
        <motion.div
          className="w-full max-w-[1100px] text-creme"
          style={{ scale: reduce ? 1 : logoScale }}
          initial={reduce ? false : { opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        >
          <svg viewBox={VIEW} role="img" aria-label="Ponte" fill="currentColor" className="w-full" style={{ overflow: 'visible' }}>
            {pieces.map((p) => (
              <Piece key={p.pts} p={p} mx={mx} my={my} progress={progress} time={time} still={reduce} />
            ))}
          </svg>
        </motion.div>
        <motion.p
          className="mt-4 text-center text-xl text-pessego sm:mt-6 sm:text-3xl"
          style={{ opacity: taglineOpacity, y: taglineY }}
        >
          {tagline}
        </motion.p>
        <motion.span
          aria-hidden="true"
          style={{ opacity: hintOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-label uppercase text-creme/50"
        >
          Role para conhecer ↓
        </motion.span>
      </div>
    </div>
  )
}
