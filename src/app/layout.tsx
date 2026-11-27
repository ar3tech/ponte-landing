import type { Metadata, Viewport } from 'next'
import { Anton, Figtree } from 'next/font/google'
import { SmoothScroll } from '@/components/SmoothScroll'
import { site } from '@/data/site'
import './globals.css'

// Fontes gratuitas próximas da identidade: Anton (títulos condensados) e Figtree (texto).
const display = Anton({ subsets: ['latin'], weight: '400', display: 'swap', variable: '--font-display' })
const sans = Figtree({ subsets: ['latin'], weight: ['400', '500', '600', '700'], display: 'swap', variable: '--font-sans' })

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? site.url
const title = `${site.name} — ${site.tagline}`

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFF5E8',
}

export const metadata: Metadata = {
  metadataBase: new URL(BASE_URL),
  title,
  description: site.description,
  alternates: { canonical: '/' },
  openGraph: {
    title,
    description: site.description,
    url: '/',
    siteName: site.name,
    type: 'website',
    locale: 'pt_BR',
  },
  twitter: { card: 'summary_large_image', title, description: site.description },
  robots: { index: true, follow: true },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-creme font-sans text-cacau antialiased">
        <SmoothScroll />
        {children}
      </body>
    </html>
  )
}
