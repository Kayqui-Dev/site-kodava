import { installInertia } from './inertia'
import { Journey } from './Journey'
import { chapterNumber, readProgress } from './chapters'
import { Tide } from './Tide'
import { Scene } from './Camera'
import { Brand, WhatsApp } from './Brand'
import {Solutions, Process} from './Solutions'
import { Work, Film, Compare } from './Work'
import { Questions, Contact, Footer } from './Contact'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { ArrowDown, ArrowDownRight, Rotate3d } from 'lucide-react'
import { mountOcean } from './ocean'
import { mountCrystal } from './crystal'

const links = [
  ['inicio', 'Início'],
  ['projetos', 'Projetos'],
  ['comparar', 'Comparar'],
  ['solucoes', 'Soluções'],
  ['processo', 'Processo'],
  ['duvidas', 'Dúvidas'],
  ['contato', 'Orçamento'],
]

export function GlassMenu() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState('inicio'),
    [raised, setRaised] = useState(false)
  const percent = useRef<HTMLSpanElement>(null)
  const header = useRef<HTMLElement>(null),
    button = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    let frame = 0
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.scene:not(#brutus), .tide'))
    const portfolio = document.querySelector(".work")
    const tide = document.querySelector(".tide")
    const update = () => {
      frame = 0
      const end = document.documentElement.scrollHeight - innerHeight
      const bounds = portfolio?.getBoundingClientRect()
      header.current?.toggleAttribute("data-in-work", !!bounds && (tide?.getBoundingClientRect().top ?? bounds.top) < innerHeight * .68 && bounds.bottom > innerHeight * .32)
      const current = sections
        .filter((s) => s && s.getBoundingClientRect().top <= innerHeight * 0.42)
        .pop()
      setActive(end > 0 && scrollY >= end - 5 ? 'contato' : current?.dataset.chapter || current?.id || 'inicio')
      setRaised(scrollY > 60)
      const progress = readProgress(scrollY, end)
      header.current?.style.setProperty('--read', String(progress))
      const value = Math.round(progress * 100) + '%'
      if (percent.current && percent.current.textContent !== value) percent.current.textContent = value
    }
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    const close = (e: Event) => {
      if (!header.current?.contains(e.target as Node)) setOpen(false)
    }
    const escape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        button.current?.focus()
      }
    }
    update()
    window.addEventListener('scroll', queue, { passive: true })
    window.addEventListener('resize', queue)
    document.addEventListener('pointerdown', close)
    document.addEventListener('focusin', close)
    header.current?.addEventListener('keydown', escape)
    const h = header.current
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', queue)
      window.removeEventListener('resize', queue)
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('focusin', close)
      h?.removeEventListener('keydown', escape)
    }
  }, [])
  return (
    <header ref={header} className={raised ? 'raised' : ''}>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <filter id="menu-water" colorInterpolationFilters="sRGB">
            <feTurbulence type="fractalNoise" baseFrequency=".017 .035" numOctaves="2" result="waves" />
            <feDisplacementMap in="SourceGraphic" in2="waves" scale="14" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>
      <div className="bar wrap">
        <Brand />
        <div className={'glass' + (open ? ' open' : '')}>
          <button
            ref={button}
            type="button"
            aria-controls="sections"
            aria-expanded={open}
            aria-label={open ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setOpen(!open)}
          >
            <span className="menu-lines" aria-hidden="true" />
          </button>
          <nav aria-label="Principal" id="sections">
            {links.map(([id, title], i) => (
              <a
                key={id}
                href={'#' + id}
                style={{ '--i': i } as CSSProperties}
                aria-current={active === id ? 'location' : undefined}
                onClick={() => setOpen(false)}
              >
                <span aria-hidden="true">0{i + 1}</span>
                {title}
                <ArrowDownRight size={20} aria-hidden="true" />
              </a>
            ))}
          </nav>
        </div>
        <WhatsApp compact />
      </div>
      <div className="logbook" aria-hidden="true">
        <b>0{chapterNumber(active)}</b>
        <small>/06</small>
        <i />
        <span ref={percent}>0%</span>
      </div>
    </header>
  )
}

function Sculpture() {
  const ref = useRef<HTMLCanvasElement>(null)
  const [fallback, setFallback] = useState(false)
  useEffect(() => {
    const canvas = ref.current!
    if (!canvas.getContext('webgl2', { antialias: true, alpha: true, powerPreference: 'low-power' })) {
      setFallback(true)
      return
    }
    let dispose: (() => void) | undefined
    const idle = window.requestIdleCallback?.(() => { dispose = mountCrystal(canvas) }, { timeout: 900 })
    const timer = idle === undefined ? setTimeout(() => { dispose = mountCrystal(canvas) }, 450) : 0
    return () => { if (idle !== undefined) cancelIdleCallback(idle); clearTimeout(timer); dispose?.() }
  }, [])
  return (
    <div className="sculpture">
      {fallback ? (
        <img src="./k.png" width="320" height="320" alt="K azul da Kodava" />
      ) : (
        <button
          className="turn"
          type="button"
          aria-label="Girar o K em 3D. Arraste ou use as setas. Home restaura a posição."
        >
          <canvas ref={ref} aria-hidden="true" />
          <span className="turn-hint">
            <Rotate3d size={20} />
            Arraste para girar
          </span>
        </button>
      )}
    </div>
  )
}

export function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(' ').map((word, i) => (
        <span key={i} className="word" style={{ '--i': i } as CSSProperties}>
          {word}{' '}
        </span>
      ))}
    </>
  )
}

function Hero() {
  const sea=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    let dispose: (() => void) | undefined
    const idle = window.requestIdleCallback?.(() => { dispose = mountOcean(sea.current!) }, { timeout: 900 })
    const timer = idle === undefined ? setTimeout(() => { dispose = mountOcean(sea.current!) }, 450) : 0
    return () => { if (idle !== undefined) cancelIdleCallback(idle); clearTimeout(timer); dispose?.() }
  },[])
  return (
    <section className="hero">
      <picture>
        <source media="(max-width: 760px)" srcSet="./sea-mobile.webp" />
        <img
          src="./sea.webp"
          fetchPriority="high"
          width="2400"
          height="1500"
          className="sea"
          alt=""
        />
      </picture>
      <canvas aria-hidden="true" ref={sea} className="ocean" />
      <div className="wrap stage">
        <div className="pitch">
          <h1>
            <Words text="Sites para" />
            <span className="editorial">
              <Words text="vender mais." />
            </span>
          </h1>
          <div className="offer">
          <p>Cansou de explicar tudo no WhatsApp? Seu site mostra o serviço. O cliente já chega com o pedido.</p>
          <div className="actions">
            <a className="cta" target="_blank" rel="noreferrer" href="https://wa.me/5511919091969?text=Ol%C3%A1%2C%20Kodava!%20Quero%20um%20or%C3%A7amento%20para%20um%20site.">Pedir orçamento no WhatsApp <ArrowDownRight size={20}/></a>
            <a href="#projetos" className="explore">
              Ver projetos <ArrowDown size={18} />
            </a>
          </div>
          </div>
        </div>
        <Sculpture />
      </div>
      <div className="wrap edge">
        <a href="#projetos">
          <ArrowDown size={20} />
          Role para explorar
        </a>
        <span>São Paulo, Brasil</span>
      </div>
    </section>
  )
}

export function App() {
 useEffect(installInertia, [])
 const [reference,setReference]=useState('')
 const [goal,choose]=useState(-1)
  return (
    <>
      <a className="skip" href="#conteudo">
        Pular para o conteúdo
      </a>
      <GlassMenu />
      <main id="conteudo">
        <Scene id="inicio"><Hero /></Scene>
        <Tide />
        <Scene id="projetos"><Work onReference={setReference} /></Scene>
        <Scene id="brutus"><Film /></Scene>
        <Scene id="comparar"><Compare /></Scene>
        <Scene id="solucoes"><Solutions choose={choose}/></Scene>
        <Scene id="processo"><Process/><Journey/></Scene>
        <Scene id="duvidas"><Questions /></Scene>
        <Scene id="contato"><Contact reference={reference} setReference={setReference} goal={goal} choose={choose}/></Scene>
      </main>
      <Footer />
    </>
  )
}
