import { useEffect, useRef, useState } from 'react'
import {
  ArrowLeft, ArrowDownRight,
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

import {projects, stories, storyStep} from './projects'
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

const steps = ['Capa','Problema','Telas e processo','Detalhe','Resultado','Seu projeto']

export function Work({onReference}:{onReference:(name:string)=>void}) {
 const [index,select]=useState(0)
 const project=projects[index]
 const [step,setStep]=useState(0)
 const section=useRef<HTMLElement>(null)
 const [hue,flow,problem,process,detail]=stories[index]
 const route=flow.split(' → ')
 const action=['Pedir orçamento','Enviar encomenda','Agendar horário','Falar com o escritório','Explorar acervo','Ver projetos','Pedir cotação','Abrir cardápio'][index]
 const copy=[flow,problem,process,detail,project.work,'O que você levaria de '+project.name+' para o seu site?']
 const light=step===2||step===4
 const theme={
   '--tone':hue,
   '--accent':`hsl(${hue} 80% ${light?24:78}%)`,
   backgroundColor:`hsl(${hue}, ${[58,22,42,70,76,45][step]}%, ${[15,6,94,11,82,16][step]}%)`,
 } as React.CSSProperties
 useEffect(()=>{
   const el=section.current!
   let previous=-1
   const sync=()=>{
     const range=el.offsetHeight-el.firstElementChild!.clientHeight
     if(range<=0){previous=-1;return}
     const progress=-el.getBoundingClientRect().top/range
     const current=storyStep(progress)
     if(previous!==current){previous=current;setStep(current)}
   }
   const observer=new ResizeObserver(sync)
   observer.observe(el)
   window.addEventListener('scroll',sync,{passive:true})
   return ()=>{observer.disconnect();window.removeEventListener('scroll',sync)}
 },[])
 function jump(i:number){
   const el=section.current!
   const range=el.offsetHeight-el.firstElementChild!.clientHeight
   if(range<=0){setStep(i);return}
   window.scrollBy({top:el.getBoundingClientRect().top+range*(i+.5)/6,behavior:'instant'})
 }
 const pointer=useRef<{x:number,y:number}|null>(null)
 const next=(dir:number)=>select(i=>(i+dir+projects.length)%projects.length)
 return <>
  <section ref={section} className="work" aria-label="Projetos" aria-roledescription="carrossel" onKeyDown={e=>{
    if(e.target instanceof HTMLSelectElement)return
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();next(e.key==='ArrowRight'?1:-1)}
  }}>
   <div className="case-stage" data-step={step} data-light={light} style={theme}>
    <div className="case-head">
     <div className="case-picker">
      <h2>Projetos</h2>
      <button aria-label="Projeto anterior" onClick={()=>next(-1)}><ArrowLeft size={18}/></button>
      <select aria-label="Escolher projeto" value={index} onChange={e=>select(Number(e.target.value))}>
       {projects.map((p,i)=><option value={i} key={p.name}>{p.name}</option>)}
      </select>
      <button aria-label="Próximo projeto" onClick={()=>next(1)}><ArrowRight size={18}/></button>
     </div>
     <div className="case-track" role="group" aria-label="Etapas do projeto">
      {steps.map((name,i)=><button key={name} aria-label={`Etapa ${i+1}, ${name}`} data-filled={i<=step}
       aria-current={step===i?'step':undefined} onClick={()=>jump(i)}>0{i+1}<span>{name}</span></button>)}
     </div>
    </div>
    <div className="case-browser" onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0)return
      if(e.isTrusted)e.currentTarget.setPointerCapture(e.pointerId)
      pointer.current={x:e.clientX,y:e.clientY}
    }} onPointerUp={e=>{
      if(!pointer.current||!e.isPrimary)return
      const dx=e.clientX-pointer.current.x,dy=e.clientY-pointer.current.y
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)next(dx<0?1:-1)
      pointer.current=null
    }} onPointerCancel={()=>pointer.current=null}>
      <div className="case-bar"><i/>{project.url?new URL(project.url).hostname:project.name}<span>0{step+1} / 06</span></div>
      <figure key={index} data-project={index} className={project.screen?'full-site':''}>
       <img draggable="false" src={project.image} alt={project.alt} loading="lazy" decoding="async"/>
       {step===0&&!project.screen&&<figcaption><small>{project.type}</small>{project.name}</figcaption>}
       {step===1&&<figcaption>{problem}</figcaption>}
       {step===2&&<ol>{route.map((label,i)=><li key={label}><b>0{i+1}</b>{label}</li>)}</ol>}
       {step===4&&<figcaption>{project.name}<small>{action} ↗</small></figcaption>}
       {step===5&&<figcaption>Seu site aqui</figcaption>}
      </figure>
    </div>
    <div className="case-notes" aria-live="polite" aria-atomic="true">
     <h3><span>0{step+1}</span> {steps[step]}</h3>
     <p>{step===1?project.name+' · '+project.type:copy[step]}</p>
     <div className="case-actions">
      {step<5?<button onClick={()=>jump(step+1)}>{steps[step+1]} <ArrowRight size={17}/></button>:
       <a href="#contato" onClick={()=>onReference(project.name)}>Usar como referência <ArrowDownRight size={17}/></a>}
      {project.url&&<a target="_blank" rel="noreferrer" href={project.url}>Ver site <ArrowUpRight size={16}/></a>}
     </div>
    </div>
   </div>
  </section>
  <Ticker/>
 </>
}

export function Film(){
 const reel=useRef<HTMLElement>(null)
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger)
  const mm=gsap.matchMedia()
  mm.add('(prefers-reduced-motion: no-preference)',()=>{
   const timeline=gsap.timeline({scrollTrigger:{trigger:'#brutus',start:'top top',end:'bottom bottom',scrub:.12,invalidateOnRefresh:true},defaults:{ease:'none'}})
   timeline.to('.room',{scale:1.45,duration:.7},0)
     .to('.room',{opacity:0,duration:.36},.32)
     .fromTo('.cut',{scale:1.04,opacity:0},{opacity:.63,scale:1.18,duration:.5},.28)
     .from('.film-copy .word',{opacity:0,y:28,stagger:.056,duration:.15},.52)
     .to('.cut',{scale:1.28,duration:.26},.78)
  },reel)
  return ()=>mm.revert()
 },[])
 return <section className="cinema" ref={reel} aria-label="Barbearia BRUTUS">
   <div className="film">
    <img loading="lazy" decoding="async" className="room" src="./interior-1200.webp" alt="Interior de barbearia com poltronas e espelhos"/>
    <img loading="lazy" decoding="async" className="cut" src="./fade-1200.webp" alt="Barbeiro fazendo o acabamento do corte"/>
    <h2 className="film-copy">{'Do corte ao horário marcado.'.split(' ').map(t=><span className="word" key={t}>{t} </span>)}</h2>
   </div>
 </section>
}

export function Compare() {
  const [split, setSplit] = useState(47)
  return (
    <section className="compare wrap section">
      <div className="comparison-copy">
        <h2 data-reveal>
          O que muda <span className="editorial">com um site?</span>
        </h2>
        <p>
          O cliente encontrou a barbearia, mas como marca um corte? Arraste para ver o caminho até o agendamento.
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
          <p>Sem link para agendar</p>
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
