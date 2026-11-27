'use client'

import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { useRef } from 'react'

// Frase grande em que as palavras "acendem" conforme a página rola,
// com formas da marca encaixadas entre as palavras (que giram com a rolagem).

export type Token = string | { shape: string; color: string }

const SHAPES: Record<string, string> = {
  quad: '4,20 92,4 86,84 0,96',
  pipa: '30,0 96,18 76,96 0,70',
  seta: '0,30 60,0 96,40 50,96 10,80',
}

function Word({ word, range, progress }: { word: string; range: [number, number]; progress: MotionValue<number> }) {
  const opacity = useTransform(progress, range, [0.18, 1])
  return (
    <motion.span style={{ opacity }} className="inline-block">
      {word}
    </motion.span>
  )
}

function Shape({ token, range, progress }: { token: { shape: string; color: string }; range: [number, number]; progress: MotionValue<number> }) {
  const scale = useTransform(progress, range, [0.2, 1])
  const rotate = useTransform(progress, [0, 1], [-40, 40])
  return (
    <motion.svg
      viewBox="0 0 96 100"
      aria-hidden="true"
      className="mx-[0.12em] inline-block h-[0.78em] w-[0.78em] align-[-0.05em]"
      style={{ scale, rotate }}
    >
      <polygon points={SHAPES[token.shape] ?? SHAPES.quad} fill={token.color} />
    </motion.svg>
  )
}

export function ScrollWords({ tokens, className }: { tokens: Token[]; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const n = tokens.length
  return (
    <p ref={ref} className={className}>
      {tokens.map((t, i) => {
        const range: [number, number] = [i / n, Math.min(1, (i + 1.5) / n)]
        return typeof t === 'string' ? (
          <span key={i}>
            <Word word={t} range={range} progress={scrollYProgress} />{' '}
          </span>
        ) : (
          <span key={i}>
            <Shape token={t} range={range} progress={scrollYProgress} />{' '}
          </span>
        )
      })}
    </p>
  )
}
