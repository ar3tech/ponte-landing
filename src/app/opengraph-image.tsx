import { ImageResponse } from 'next/og'
import { site } from '@/data/site'
import { archivoBold, CACAU, CREME, LogoSvg } from '@/lib/og'

export const alt = `${site.name} — ${site.tagline}`
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background: CACAU,
          color: CREME,
          fontFamily: 'Archivo',
          position: 'relative',
        }}
      >
        <svg width={1200} height={630} viewBox="0 0 1200 630" style={{ position: 'absolute', top: 0, left: 0 }}>
          <polygon points="900,330 1140,290 1136,630 880,630" fill="#EFC7A4" />
          <polygon points="1010,180 1200,130 1200,420 990,360" fill="#F37F69" fillOpacity={0.88} />
          <polygon points="0,470 230,440 250,630 0,630" fill="#FF773D" />
        </svg>
        <LogoSvg width={640} color={CREME} />
        <div style={{ marginTop: 40, fontSize: 40, color: CREME }}>{site.tagline}</div>
        <div style={{ position: 'absolute', bottom: 40, left: 60, fontSize: 20, letterSpacing: 4, textTransform: 'uppercase', color: 'rgba(255,245,232,0.6)' }}>
          ponte.wilbetech.com.br
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [{ name: 'Archivo', data: await archivoBold, style: 'normal', weight: 700 }],
    }
  )
}
