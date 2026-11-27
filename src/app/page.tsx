import { Lines } from '@/components/Lines'
import { Logo } from '@/components/Logo'
import { Marquee } from '@/components/Marquee'
import { Parallax } from '@/components/Parallax'
import { ScrollWords } from '@/components/ScrollWords'
import { Reveal } from '@/components/Reveal'
import { Halftone, ShapeCluster } from '@/components/Shapes'
import { site } from '@/data/site'

// Tema claro e fundo contínuo: a página toda fica sobre o creme, sem blocos de cor
// separando as seções. A cor aparece nas formas, nos cartões e nos detalhes.

const principios = [
  {
    titulo: 'O vínculo é o centro',
    texto: 'A Ponte existe para aproximar pais e filhos. Nunca para ficar entre eles.',
    cor: 'bg-laranja text-cacau',
  },
  {
    titulo: 'Quem ensina são os pais',
    texto: 'A Ponte orienta, organiza e acompanha nos bastidores. O protagonismo é da família.',
    cor: 'bg-pessego text-cacau',
  },
  {
    titulo: 'Aprender não é joguinho',
    texto: 'Sem pontos, medalhas ou recompensas. A curiosidade da criança é o que move.',
    cor: 'bg-vermelho text-creme',
  },
  {
    titulo: 'Tela na medida certa',
    texto: 'O uso de telas segue as recomendações da Sociedade Brasileira de Pediatria para cada idade.',
    cor: 'bg-lima text-cacau',
  },
  {
    titulo: 'Avaliar é observar',
    texto: 'O progresso é acompanhado pelo que acontece de verdade no dia a dia, e não por provas.',
    cor: 'bg-cacau text-creme',
  },
  {
    titulo: 'Formar quem educa',
    texto: 'Cada orientação ensina um pouco de pedagogia aos pais. A família cresce junto.',
    cor: 'bg-coral text-cacau',
  },
]

function CtaButton({ className = '' }: { className?: string }) {
  return (
    <a
      href={site.cta.href}
      className={`inline-flex items-center gap-3 rounded-full bg-laranja px-7 py-4 text-base font-semibold text-cacau transition-colors duration-300 ease-out hover:bg-cacau hover:text-creme sm:text-lg ${className}`}
    >
      {site.cta.label}
      <span aria-hidden="true">→</span>
    </a>
  )
}

const wrap = 'relative mx-auto max-w-7xl px-6 sm:px-10'

export default function Home() {
  return (
    <main className="overflow-x-clip">
      {/* Topo */}
      <header className={`${wrap} z-10 flex items-center justify-between py-6`}>
        <a href="#" aria-label="Ponte, início" className="text-cacau">
          <Logo className="h-8 w-auto sm:h-9" />
        </a>
        <a
          href={site.cta.href}
          className="rounded-full border border-cacau/25 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-laranja hover:bg-laranja"
        >
          Quero conhecer
        </a>
      </header>

      {/* Abertura */}
      <section className={`${wrap} pb-24 pt-12 sm:pb-32 sm:pt-20`}>
        <Parallax speed={90} rotate={8} className="pointer-events-none absolute -right-24 top-6 w-[70vw] max-w-[640px] sm:-right-10 lg:right-0">
          <ShapeCluster
            viewBox="0 0 500 420"
            shapes={[
              { points: '30,170 300,120 296,380 0,420', color: '#EFC7A4' },
              { points: '200,60 440,0 500,25 420,300 190,215', color: '#F37F69', opacity: 0.85 },
            ]}
          />
        </Parallax>
        <div className="relative">
          <Reveal>
            <p className="mb-8 text-label uppercase text-vermelho">{site.tagline}</p>
          </Reveal>
          <Lines
            as="h1"
            lines={['Aprender é', 'criar pontes.']}
            className="max-w-5xl font-display text-display-hero uppercase"
            delay={0.05}
          />
          <Reveal delay={0.3}>
            <p className="mt-10 max-w-xl text-pretty text-lg leading-relaxed text-cacau/80 sm:text-xl">
              A Ponte é um mentor pedagógico para famílias que educam os filhos em casa. Quem ensina são vocês. A
              Ponte caminha ao lado.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <CtaButton className="mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Frase que acende com a rolagem */}
      <section className={`${wrap} py-16 sm:py-24`}>
        <ScrollWords
          className="font-display text-[clamp(2.5rem,7.5vw,7rem)] uppercase leading-[0.98]"
          tokens={[
            'Pontes',
            { shape: 'quad', color: '#FF773D' },
            'entre',
            'pais',
            'e',
            'filhos,',
            { shape: 'pipa', color: '#F37F69' },
            'entre',
            'o',
            'que',
            'se',
            'sabe',
            { shape: 'seta', color: '#DB443A' },
            'e',
            'o',
            'que',
            'se',
            'descobre.',
          ]}
        />
      </section>

      {/* Uma nova forma de aprender */}
      <section className={`${wrap} py-24 sm:py-36`}>
        <Parallax speed={140} rotate={10} className="pointer-events-none absolute -right-16 -top-10 w-[46vw] max-w-[440px]">
          <ShapeCluster
            viewBox="0 0 500 420"
            shapes={[
              { points: '60,150 320,120 300,360 0,400', color: '#E4EBA4' },
              { points: '200,40 440,0 500,25 420,300 190,215', color: '#FF773D', opacity: 0.8 },
            ]}
          />
        </Parallax>
        <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Lines lines={['Uma nova forma', 'de aprender.']} className="font-display text-display-xl uppercase" />
          <div className="space-y-6 text-lg leading-relaxed text-cacau/80">
            <Reveal delay={0.1}>
              <p className="text-pretty">
                A Ponte parte de uma ideia simples: cada criança tem a sua própria maneira de aprender. E ninguém
                conhece essa criança melhor do que a própria família.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-pretty">
                Por isso a Ponte não substitui os pais. Ela trabalha nos bastidores, como um tutor pedagógico que
                acompanha a família todos os dias, conectando conhecimento, vínculo e autonomia.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Princípios */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <div className="mb-14 flex flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <Lines
            lines={['Lúdica, sem ser infantil.', 'Confiável, sem ser rígida.']}
            className="font-display text-display-lg uppercase"
          />
          <Reveal delay={0.1}>
            <p className="max-w-sm text-lg leading-relaxed text-cacau/70">Seis princípios guiam tudo o que a Ponte faz.</p>
          </Reveal>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principios.map((p, i) => (
            <Reveal
              as="li"
              key={p.titulo}
              delay={(i % 3) * 0.08}
              className={`${p.cor} flex min-h-[15rem] flex-col justify-between rounded-sm p-7 sm:p-8`}
            >
              <span className="font-display text-5xl leading-none opacity-40">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-3xl uppercase leading-none sm:text-[2.1rem]">{p.titulo}</h3>
                <p className="mt-4 text-base leading-relaxed opacity-85">{p.texto}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Faixa contínua */}
      <section className="relative py-16 sm:py-24" aria-label="Pequenas formas. Grandes conexões.">
        <Parallax speed={80} className="pointer-events-none absolute -right-10 top-0 w-[55vw] max-w-[520px] opacity-[0.12]">
          <Halftone color="#38241F" id="ht-faixa" />
        </Parallax>
        <Marquee className="relative font-display text-[clamp(3.5rem,11vw,11rem)] uppercase leading-[1.15]" baseSpeed={1.6}>
          <span className="px-[0.25em] text-laranja">Pequenas formas</span>
          <svg viewBox="0 0 96 100" className="h-[0.6em] w-[0.6em]" aria-hidden="true">
            <polygon points="4,20 92,4 86,84 0,96" fill="#DB443A" />
          </svg>
          <span className="px-[0.25em]">Grandes conexões</span>
          <svg viewBox="0 0 96 100" className="h-[0.6em] w-[0.6em]" aria-hidden="true">
            <polygon points="30,0 96,18 76,96 0,70" fill="#F37F69" />
          </svg>
        </Marquee>
      </section>

      {/* Como pensamos */}
      <section className={`${wrap} py-24 sm:py-32`}>
        <Reveal>
          <p className="mb-6 text-label uppercase text-vermelho">Como pensamos</p>
        </Reveal>
        <Lines
          lines={['O conhecimento', 'nasce das conexões.']}
          className="mb-14 max-w-4xl font-display text-display-lg uppercase sm:mb-20"
        />
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="border-t border-cacau/15 pt-8">
            <h3 className="font-display text-4xl uppercase text-laranja">Acompanhar de perto</h3>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-cacau/80">
              Aprender é um caminho feito todos os dias, com alguém por perto. Autonomia responsável e solidária,
              descobertas a partir de projetos, avaliação contínua. E uma convicção: todos aprendem uns com os outros.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="border-t border-cacau/15 pt-8">
            <h3 className="font-display text-4xl uppercase text-laranja">Crescer junto</h3>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-cacau/80">
              Cada criança tem o seu ritmo, e o caminho se adapta a ela e cresce com ela. A Ponte fica nos
              bastidores, para que quem esteja ao lado da criança sejam sempre os pais.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Para quem é */}
      <section className={`${wrap} grid gap-12 py-24 sm:py-32 lg:grid-cols-2 lg:items-center`}>
        <div>
          <Lines lines={['Para famílias', 'que educam em casa.']} className="font-display text-display-lg uppercase" />
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-lg text-pretty text-lg leading-relaxed text-cacau/80">
              A Ponte começa pelos primeiros passos: alfabetização e matemática, para crianças de 5 a 8 anos, com
              currículo alinhado à BNCC. Os dados das crianças são tratados com o cuidado que a LGPD exige e nunca são
              usados para publicidade.
            </p>
          </Reveal>
        </div>
        <Parallax speed={70} rotate={6} className="mx-auto w-full max-w-md">
          <ShapeCluster
            viewBox="0 0 500 360"
            shapes={[
              { points: '20,60 280,30 250,300 0,330', color: '#38241F' },
              { points: '220,120 470,90 500,320 260,360', color: '#FF773D', opacity: 0.9 },
              { points: '300,0 420,20 400,140 290,110', color: '#DB443A', opacity: 0.9 },
            ]}
          />
        </Parallax>
      </section>

      {/* Chamada final */}
      <section id="conhecer" className={`${wrap} py-28 sm:py-40`}>
        <Parallax speed={60} rotate={-6} className="pointer-events-none absolute -left-20 bottom-0 w-[38vw] max-w-[360px] opacity-90">
          <ShapeCluster
            viewBox="0 0 500 420"
            shapes={[
              { points: '30,170 300,120 296,380 0,420', color: '#E4EBA4' },
              { points: '200,60 440,0 500,25 420,300 190,215', color: '#EFC7A4', opacity: 0.85 },
            ]}
          />
        </Parallax>
        <div className="relative text-center">
          <Lines
            lines={['Vamos criar', 'essa ponte juntos?']}
            className="font-display text-display-xl uppercase"
          />
          <Reveal delay={0.1}>
            <p className="mx-auto mt-8 max-w-xl text-pretty text-lg leading-relaxed text-cacau/80 sm:text-xl">
              Se você educa seus filhos em casa e quer saber mais sobre a Ponte, fale com a gente.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <CtaButton className="mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Rodapé */}
      <footer className={`${wrap} flex flex-col gap-8 py-12 text-sm text-cacau/70 sm:flex-row sm:items-end sm:justify-between`}>
        <div>
          <Logo className="h-7 w-auto text-cacau" />
          <p className="mt-3">{site.tagline}</p>
        </div>
        <p>
          © {new Date().getFullYear()} Ponte · um projeto{' '}
          <a href={site.wilbe} className="underline decoration-cacau/30 underline-offset-4 hover:text-laranja">
            Wilbe
          </a>
        </p>
      </footer>
    </main>
  )
}
