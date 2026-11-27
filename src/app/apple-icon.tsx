import { ImageResponse } from 'next/og'
import { CACAU, LARANJA } from '@/lib/og'

export const size = { width: 180, height: 180 }
export const contentType = 'image/png'

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: CACAU }}>
        <svg width={110} height={144} viewBox="0 0 146 192" fill={LARANJA}>
          <polygon points="1,13 69,4 144,45 85,106 95,180 27,190" />
        </svg>
      </div>
    ),
    size
  )
}
