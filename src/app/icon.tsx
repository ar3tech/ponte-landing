import { ImageResponse } from 'next/og'
import { CACAU, LARANJA } from '@/lib/og'

export const size = { width: 64, height: 64 }
export const contentType = 'image/png'

// O "P" do logotipo, em laranja sobre o marrom.
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: CACAU }}>
        <svg width={44} height={56} viewBox="0 0 146 192" fill={LARANJA}>
          <polygon points="1,13 69,4 144,45 85,106 95,180 27,190" />
        </svg>
      </div>
    ),
    size
  )
}
