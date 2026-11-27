'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Título que entra linha por linha, como se saísse de trás de uma máscara.
export function Lines({
  lines,
  as = 'h2',
  className,
  delay = 0,
}: {
  lines: string[]
  as?: 'h1' | 'h2' | 'h3' | 'p'
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  const Tag = as
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        // pt/-mt deixam espaço para os acentos (É, Ã, Õ) não serem cortados pela máscara
        <span key={i} className="-mt-[0.14em] block overflow-hidden pb-[0.06em] pt-[0.14em]">
          <motion.span
            className="block"
            initial={reduce ? false : { y: '105%' }}
            whileInView={{ y: '0%' }}
            viewport={{ once: true, margin: '-6%' }}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  )
}
