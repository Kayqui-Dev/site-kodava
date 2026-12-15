import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ChevronsLeftRight,
  Pause,
  Play,
  Search,
  MapPin,
  ArrowUpRight,
} from 'lucide-react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const projects = [
  {
    name: 'BRUTUS',
    type: 'Conceito para barbearia',
    image: '01-hero',
    alt: 'Página da barbearia BRUTUS com foto de um corte e chamada para agendar',
  },
  {
    name: 'Empório Glass',
    type: 'Vidraçaria',
    image: 'emporioglass',
    alt: 'Abertura do site da Empório Glass com destaque para o orçamento',
  },
  {
    name: 'Açaí Puro',
    type: 'Açaiteria',
    image: 'acai-puro',
    alt: 'Abertura em tons de roxo do site Açaí Puro',
  },
]
const phrases = [
  'Sites sob medida',
  'Catálogos digitais',
  'Orçamentos pelo WhatsApp',
  'Agendamentos',
]

function Ticker() {
  const [paused, setPaused] = useState(false)
  const ticker = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = ticker.current!
    const io = new IntersectionObserver(
      (entries) => {
        const latest = entries[entries.length - 1]
        el.classList.toggle('running', latest.isIntersecting && latest.intersectionRatio >= 0.01)
      },
      { threshold: [0, 0.01] },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div className="ticker" ref={ticker}>
      <div className={'track' + (paused ? ' paused' : '')}>
        {[0, 1].map((i) => (
          <div key={i} aria-hidden={!!i}>
            {phrases.map((text) => (
              <span key={text}>
                {text}
                <span className="spark" aria-hidden="true" />
              </span>
            ))}
          </div>
        ))}
      </div>
      <button
        type="button"
        onClick={() => setPaused(!paused)}
        aria-label={paused ? 'Retomar faixa' : 'Pausar faixa'}
      >
        {paused ? <Play size={18} /> : <Pause size={18} />}
      </button>
    </div>
  )
}

export function Work() {
  const ref = useRef<HTMLElement>(null)
  const [index, select] = useState(0)
  const project = projects[index]
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const mm = gsap.matchMedia()
    mm.add(
      '(prefers-reduced-motion: no-preference) and (min-width: 761px) and (min-height: 650px)',
      () => {
        const layout = ref.current!
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: layout,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.28,
            invalidateOnRefresh: true,
          },
          defaults: { ease: 'none' },
        })
        timeline
          .to('.work-tools', { opacity: 0, y: -24, duration: 0.15 })
          .to('.capture', { scale: 3.1, opacity: 0, duration: 0.51, ease: 'power1.in' }, 0)
          .fromTo(
            '.room',
            { scale: 1, opacity: 0 },
            { scale: 2.25, opacity: 0.74, duration: 0.44 },
            0.16,
          )
          .to('.room', { opacity: 0, duration: 0.2 }, 0.6)
          .fromTo(
            '.cut',
            { opacity: 0, scale: 1 },
            { opacity: 0.46, scale: 1.25, duration: 0.39 },
            0.61,
          )
          .fromTo(
            '.film-copy .word',
            { opacity: 0, y: 28 },
            { opacity: 1, y: 0, stagger: 0.035, duration: 0.1 },
            0.72,
          )
        ScrollTrigger.refresh()
      },
      ref,
    )
    return () => mm.revert()
  }, [])
  return (
    <>
      <Ticker />
      <section id="projetos" className="work" ref={ref} aria-label="Projetos">
        <div className="pinned">
          <div className="wrap reel">
            <div className="work-tools">
              <h2 data-reveal>Projetos</h2>
              <div className="pagination">
                <button
                  aria-label="Projeto anterior"
                  onClick={() => select((index + projects.length - 1) % projects.length)}
                >
                  <ArrowLeft />
                </button>
                <button
                  aria-label="Próximo projeto"
                  onClick={() => select((index + 1) % projects.length)}
                >
                  <ArrowRight />
                </button>
              </div>
            </div>
            <div className="capture">
              <img
                key={project.name}
                src={'./' + project.image + '.webp'}
                alt={project.alt}
                loading="lazy"
                width="1440"
                height="810"
              />
            </div>
            <div className="work-tools caption" aria-live="polite">
              <div>
                <strong>{project.name}</strong>
                <span>{project.type}</span>
              </div>
              <span>
                {index + 1} / {projects.length}
              </span>
            </div>
          </div>
          <div className="film" aria-hidden="true">
            <img
              loading="lazy"
              className="cut"
              src="./fade-1200.webp"
              alt=""
              width="1200"
              height="800"
            />
            <img
              loading="lazy"
              className="room"
              src="./interior-1200.webp"
              alt=""
              width="1200"
              height="800"
            />
            <div className="film-copy">
              {'Da busca ao primeiro contato.'.split(' ').map((t) => (
                <span key={t} className="word">
                  {t}{' '}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export function Compare() {
  const [split, setSplit] = useState(42)
  return (
    <section id="comparar" className="compare wrap section">
      <div className="comparison-copy">
        <h2 data-reveal>
          O que muda <span className="editorial">com um site?</span>
        </h2>
        <p>
          Imagine que alguém procura sua barbearia. Arraste a divisão para ver o que essa pessoa
          encontra.
        </p>
      </div>
      <div className="comparison">
        <div className="before" aria-hidden={split === 0}>
          <div className="search">
            <Search size={20} />
            BRUTUS
          </div>
          <strong>Barbearia BRUTUS</strong>
          <span>
            <MapPin size={18} /> Barbearia
          </span>
          <p>Nenhum site disponível</p>
        </div>
        <div
          className="after"
          aria-hidden={split === 100}
          style={{ clipPath: 'inset(0 0 0 ' + split + '%)' }}
        >
          <img
            src="./shave-1200.webp"
            alt="Instrumentos de barbearia sobre uma bancada de madeira"
            loading="lazy"
            width="1200"
            height="800"
          />
          <div>
            <strong>BRUTUS</strong>
            <p>Corte e barba</p>
            <span>
              Agendar horário <ArrowUpRight size={18} />
            </span>
          </div>
        </div>
        <div className="divider" style={{ left: split + '%' }}>
          <ChevronsLeftRight style={{ marginLeft: split < 5 ? 28 : split > 95 ? -28 : 0 }} />
        </div>
        <input
          aria-label="Comparar barbearia sem site e com site"
          aria-valuetext={split + '% sem site e ' + (100 - split) + '% com site'}
          type="range"
          value={split}
          min="0"
          max="100"
          onChange={(e) => setSplit(+e.target.value)}
        />
      </div>
      <div className="labels">
        <button aria-pressed={split === 100} onClick={() => setSplit(100)}>
          Sem site
        </button>
        <span>Exemplo ilustrativo</span>
        <button aria-pressed={split === 0} onClick={() => setSplit(0)}>
          Com site
        </button>
      </div>
    </section>
  )
}
