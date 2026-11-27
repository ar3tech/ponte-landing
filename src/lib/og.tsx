import { readFile } from 'node:fs/promises'
import { join } from 'node:path'
import { LOGO_SHAPES, LOGO_VIEWBOX } from '@/components/Logo'

// ImageResponse só lê ttf/otf/woff, então a imagem de compartilhamento usa um TTF de /assets.
export const archivoBold = readFile(join(process.cwd(), 'assets/Archivo-Bold.ttf'))

export const CACAU = '#38241F'
export const CREME = '#FFF5E8'
export const LARANJA = '#FF773D'

export function LogoSvg({ width, color }: { width: number; color: string }) {
  const height = Math.round((width * 210) / 832)
  return (
    <svg width={width} height={height} viewBox={LOGO_VIEWBOX} fill={color}>
      {LOGO_SHAPES.map((p) => (
        <polygon key={p} points={p} />
      ))}
    </svg>
  )
}
