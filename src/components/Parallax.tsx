'use client'

import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { useRef } from 'react'

// Move o conteúdo numa velocidade diferente da rolagem (profundidade).
export function Parallax({
  children,
  speed = 120,
  rotate = 0,
  className,
}: {
  children: React.ReactNode
  speed?: number
  rotate?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const smooth = useSpring(scrollYProgress, { stiffness: 90, damping: 28 })
  const y = useTransform(smooth, [0, 1], [speed, -speed])
  const r = useTransform(smooth, [0, 1], [-rotate, rotate])
  return (
    <motion.div ref={ref} className={className} style={reduce ? undefined : { y, rotate: r }}>
      {children}
    </motion.div>
  )
}
