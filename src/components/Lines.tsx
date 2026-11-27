'use client'

import { motion, useReducedMotion } from 'framer-motion'

// Título que entra linha por linha, como se saísse de trás de uma máscara.
// O "entrou na tela" é observado na moldura de cada linha (sempre visível), e não
// no texto escondido atrás da máscara: um elemento recortado pela máscara nunca é
// considerado visível pelo navegador, e a animação não dispararia.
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
        <motion.span
          key={i}
          className="-mt-[0.14em] block overflow-hidden pb-[0.06em] pt-[0.14em]"
          initial={reduce ? false : 'hidden'}
          whileInView="shown"
          viewport={{ once: true, amount: 0.2 }}
        >
          <motion.span
            className="block"
            variants={{ hidden: { y: '105%' }, shown: { y: '0%' } }}
            transition={{ duration: 1.1, delay: delay + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </Tag>
  )
}
