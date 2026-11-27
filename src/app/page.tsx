import { Logo } from '@/components/Logo'
import { Reveal } from '@/components/Reveal'
import { Halftone, ShapeCluster } from '@/components/Shapes'
import { site } from '@/data/site'

const principios = [
  {
    titulo: 'O vínculo é o centro',
    texto: 'A tecnologia existe para aproximar pais e filhos. Nunca para ficar entre eles.',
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
    cor: 'bg-creme text-cacau',
  },
  {
    titulo: 'Formar quem educa',
    texto: 'Cada orientação ensina um pouco de pedagogia aos pais. A família cresce junto.',
    cor: 'bg-coral text-cacau',
  },
]

function CtaButton({ variant = 'laranja', className = '' }: { variant?: 'laranja' | 'cacau'; className?: string }) {
  const styles =
    variant === 'laranja'
      ? 'bg-laranja text-cacau hover:bg-creme'
      : 'bg-cacau text-creme hover:bg-creme hover:text-cacau'
  return (
    <a
      href={site.cta.href}
      className={`inline-flex items-center gap-3 rounded-full px-7 py-4 text-base font-semibold transition-colors duration-300 ease-out sm:text-lg ${styles} ${className}`}
    >
      {site.cta.label}
      <span aria-hidden="true">→</span>
    </a>
  )
}

export default function Home() {
  return (
    <main>
      {/* Topo */}
      <header className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 sm:px-10">
        <a href="#" aria-label="Ponte, início" className="text-creme">
          <Logo className="h-8 w-auto sm:h-9" />
        </a>
        <a
          href={site.cta.href}
          className="rounded-full border border-creme/30 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-laranja hover:bg-laranja hover:text-cacau"
        >
          Quero conhecer
        </a>
      </header>

      {/* Hero */}
      <section className="relative mx-auto max-w-7xl overflow-hidden px-6 pb-24 pt-12 sm:px-10 sm:pb-32 sm:pt-20">
        <ShapeCluster
          viewBox="0 0 500 420"
          className="pointer-events-none absolute -right-24 top-10 w-[70vw] max-w-[640px] opacity-90 sm:-right-10 lg:right-0"
          shapes={[
            { points: '30,170 300,120 296,380 0,420', color: '#EFC7A4' },
            { points: '200,60 440,0 500,25 420,300 190,215', color: '#F37F69', opacity: 0.88 },
          ]}
        />
        <div className="relative">
          <Reveal>
            <p className="mb-8 text-label uppercase text-pessego">{site.tagline}</p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="max-w-5xl font-display text-display-hero uppercase text-creme">
              Aprender é criar pontes.
            </h1>
          </Reveal>
          <Reveal delay={0.18}>
            <p className="mt-10 max-w-xl text-pretty text-lg leading-relaxed text-creme/85 sm:text-xl">
              A Ponte é um mentor pedagógico com inteligência artificial para famílias que educam os filhos em casa.
              Quem ensina são vocês. A Ponte caminha ao lado.
            </p>
          </Reveal>
          <Reveal delay={0.26}>
            <CtaButton className="mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Uma nova forma de aprender */}
      <section className="bg-creme text-cacau">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-[1.3fr_1fr] lg:items-end">
          <Reveal>
            <h2 className="font-display text-display-xl uppercase">
              Uma nova forma
              <br />
              de aprender.
            </h2>
          </Reveal>
          <div className="space-y-6 text-lg leading-relaxed text-cacau/85">
            <Reveal delay={0.1}>
              <p className="text-pretty">
                Inspirada na Escola da Ponte, a Ponte parte de uma ideia simples: cada criança tem a sua própria
                maneira de aprender. E ninguém conhece essa criança melhor do que a própria família.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="text-pretty">
                Por isso a Ponte não substitui os pais. Ela trabalha nos bastidores, como um tutor pedagógico que
                acompanha a família todos os dias, conectando tecnologia, conhecimento e autonomia.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Princípios */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        <div className="mb-14 flex flex-col gap-6 sm:mb-20 lg:flex-row lg:items-end lg:justify-between">
          <Reveal>
            <h2 className="font-display text-display-lg uppercase">
              Lúdica, sem ser infantil.
              <br />
              Confiável, sem ser rígida.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-lg leading-relaxed text-creme/75">
              Seis princípios guiam tudo o que a Ponte faz.
            </p>
          </Reveal>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {principios.map((p, i) => (
            <Reveal as="li" key={p.titulo} delay={(i % 3) * 0.08} className={`${p.cor} flex min-h-[15rem] flex-col justify-between p-7 sm:p-8`}>
              <span className="font-display text-5xl leading-none opacity-40">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-3xl uppercase leading-none sm:text-[2.1rem]">{p.titulo}</h3>
                <p className="mt-4 text-base leading-relaxed opacity-85">{p.texto}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      {/* Faixa de impacto */}
      <section className="relative overflow-hidden bg-black py-24 sm:py-36">
        <Halftone className="pointer-events-none absolute -right-10 top-1/2 w-[55vw] max-w-[520px] -translate-y-1/2 opacity-25" color="#FFF5E8" id="ht-faixa" />
        <div className="relative px-6 sm:px-10">
          <Reveal>
            <p className="mx-auto max-w-7xl font-display text-[clamp(1.75rem,4.5vw,4rem)] uppercase leading-none text-pessego">
              Pequenas formas.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="whitespace-nowrap text-center font-display text-[clamp(3.5rem,13vw,13rem)] uppercase leading-[0.9] text-creme">
              Grandes conexões
            </p>
          </Reveal>
        </div>
      </section>

      {/* Inspirações */}
      <section className="mx-auto max-w-7xl px-6 py-24 sm:px-10 sm:py-32">
        <Reveal>
          <p className="mb-6 text-label uppercase text-pessego">De onde vem a ideia</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mb-14 max-w-3xl font-display text-display-lg uppercase sm:mb-20">
            O conhecimento nasce das conexões.
          </h2>
        </Reveal>
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal className="border-t border-creme/20 pt-8">
            <h3 className="font-display text-4xl uppercase text-laranja">Escola da Ponte</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.14em] text-creme/60">José Pacheco · Portugal</p>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-creme/85">
              Um tutor que acompanha cada aprendiz de perto, autonomia responsável e solidária, aprendizagem por
              projetos e avaliação contínua. E uma convicção: todos aprendem uns com os outros.
            </p>
          </Reveal>
          <Reveal delay={0.1} className="border-t border-creme/20 pt-8">
            <h3 className="font-display text-4xl uppercase text-laranja">A Era do Diamante</h3>
            <p className="mt-2 text-sm uppercase tracking-[0.14em] text-creme/60">Neal Stephenson · ficção</p>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-creme/85">
              No livro, um tutor se adapta à criança e cresce com ela. A Ponte inverte essa história: a inteligência
              artificial fica nos bastidores, e quem está ao lado da criança são os pais.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Para quem é */}
      <section className="bg-pessego text-cacau">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 sm:px-10 sm:py-32 lg:grid-cols-2 lg:items-center">
          <div>
            <Reveal>
              <h2 className="font-display text-display-lg uppercase">
                Para famílias que educam em casa.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-lg text-pretty text-lg leading-relaxed text-cacau/85">
                A Ponte começa pelos primeiros passos: alfabetização e matemática, para crianças de 5 a 8 anos,
                com currículo alinhado à BNCC. Os dados das crianças são tratados com o cuidado que a LGPD exige e
                nunca são usados para publicidade.
              </p>
            </Reveal>
          </div>
          <ShapeCluster
            viewBox="0 0 500 360"
            className="mx-auto w-full max-w-md"
            shapes={[
              { points: '20,60 280,30 250,300 0,330', color: '#38241F' },
              { points: '220,120 470,90 500,320 260,360', color: '#FF773D', opacity: 0.92 },
              { points: '300,0 420,20 400,140 290,110', color: '#DB443A', opacity: 0.9 },
            ]}
          />
        </div>
      </section>

      {/* Chamada final */}
      <section id="conhecer" className="relative overflow-hidden bg-laranja text-telha">
        <div className="mx-auto max-w-7xl px-6 py-28 sm:px-10 sm:py-40">
          <Reveal>
            <h2 className="font-display text-display-xl uppercase">
              Vamos criar
              <br />
              essa ponte juntos?
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-8 max-w-xl text-pretty text-lg leading-relaxed text-telha/90 sm:text-xl">
              Se você educa seus filhos em casa e quer saber mais sobre a Ponte, fale com a gente.
            </p>
          </Reveal>
          <Reveal delay={0.18}>
            <CtaButton variant="cacau" className="mt-10" />
          </Reveal>
        </div>
      </section>

      {/* Rodapé */}
      <footer className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-12 text-sm text-creme/70 sm:flex-row sm:items-end sm:justify-between sm:px-10">
        <div>
          <Logo className="h-7 w-auto text-creme" />
          <p className="mt-3">{site.tagline}</p>
        </div>
        <p>
          © {new Date().getFullYear()} Ponte · um projeto{' '}
          <a href={site.wilbe} className="underline decoration-creme/30 underline-offset-4 hover:text-laranja">
            Wilbe
          </a>
        </p>
      </footer>
    </main>
  )
}
