'use client'

import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from 'framer-motion'
import { useRef } from 'react'

// Faixa que desliza sem parar. Acelera um pouco quando a página é rolada
// e inverte o sentido quando se rola para cima.
export function Marquee({ children, baseSpeed = 2.2, className }: { children: React.ReactNode; baseSpeed?: number; className?: string }) {
  const reduce = useReducedMotion()
  const base = useMotionValue(0)
  const { scrollY } = useScroll()
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 300 })
  const factor = useTransform(velocity, [-1500, 0, 1500], [-4, 0, 4], { clamp: false })
  const dir = useRef(1)
  const x = useTransform(base, (v) => `${wrap(-25, -50, v)}%`)

  useAnimationFrame((_, delta) => {
    if (reduce) return
    const f = factor.get()
    if (f < 0) dir.current = -1
    else if (f > 0) dir.current = 1
    const move = dir.current * baseSpeed * (delta / 1000) * (1 + Math.abs(f))
    base.set(base.get() - move)
  })

  return (
    <div className={`overflow-hidden whitespace-nowrap ${className ?? ''}`}>
      <motion.div className="flex w-max flex-nowrap" style={{ x }}>
        {[0, 1, 2, 3].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k > 0}>
            {children}
          </div>
        ))}
      </motion.div>
    </div>
  )
}
