// Logotipo PONTE redesenhado a partir da apresentação de identidade visual.
// Cada letra é feita de formas recortadas; o desenho usa `currentColor`.
export const LOGO_VIEWBOX = '0 0 832 210'

export const LOGO_SHAPES: string[] = [
  // P
  '1,13 69,4 144,45 85,106 95,180 27,190',
  // O
  '157,15 301,32 284,180 140,164',
  // N (duas peças)
  '344,1 396,13 428,74 370,109 352,177 301,164',
  '461,32 512,46 468,208 416,195 385,135 441,100',
  // T
  '512,27 655,27 655,80 512,80',
  '557,80 610,80 610,197 557,197',
  // E
  '665,34 719,26 747,194 693,202',
  '722,26 802,11 811,64 731,78',
  '731,82 771,75 780,128 740,135',
  '741,139 821,124 831,177 750,192',
]

export function Logo({ className, title = 'Ponte' }: { className?: string; title?: string }) {
  return (
    <svg viewBox={LOGO_VIEWBOX} className={className} role="img" aria-label={title} fill="currentColor">
      {LOGO_SHAPES.map((p) => (
        <polygon key={p} points={p} />
      ))}
    </svg>
  )
}
