import type { Config } from 'tailwindcss'

// Cores tiradas da apresentação de identidade visual (@omineirodesign).
const config: Config = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        cacau: '#38241F', // marrom-escuro (fundo principal)
        creme: '#FFF5E8', // creme (texto claro / fundo claro)
        laranja: '#FF773D',
        vermelho: '#DB443A',
        coral: '#F37F69',
        pessego: '#EFC7A4',
        lima: '#E4EBA4',
        telha: '#6B1E00', // marrom-avermelhado sobre o laranja
      },
      fontFamily: {
        display: ['var(--font-display)', 'Impact', 'sans-serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'display-hero': ['clamp(4rem, 15vw, 15rem)', { lineHeight: '0.86', letterSpacing: '-0.01em' }],
        'display-xl': ['clamp(3rem, 9vw, 8.5rem)', { lineHeight: '0.9', letterSpacing: '-0.005em' }],
        'display-lg': ['clamp(2.25rem, 5vw, 4.25rem)', { lineHeight: '0.95' }],
        label: ['0.75rem', { lineHeight: '1', letterSpacing: '0.14em', fontWeight: '600' }],
      },
      transitionTimingFunction: {
        out: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
}

export default config
