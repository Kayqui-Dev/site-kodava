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

const formatCount = (value:number) => String(value).padStart(2, "0")
const steps = ['Capa','Problema','Processo','Detalhe','Resultado','Contato']

export function Work({onReference}:{onReference:(name:string)=>void}) {
 const [index,select]=useState(0)
 const project=projects[index]
 const [step,setStep]=useState(0)
 const section=useRef<HTMLElement>(null)
 const [hue,flow,problem,process,detail]=stories[index]
 const titles=[project.name,'O desafio','O percurso','Em detalhe','O resultado','Seu projeto']
 const copy=[flow,problem,process,detail,project.work,'O que você levaria deste projeto para o seu site? Use a referência para começar a conversa.']
 useEffect(()=>{
   const el=section.current!
   let pinned=false
   const sync=()=>{
     const range=el.offsetHeight-el.firstElementChild!.clientHeight
     if(!pinned||range<=0)return
     const progress=-el.getBoundingClientRect().top/range
     setStep(storyStep(progress))
   }
   const measure=()=>{
     pinned=getComputedStyle(el.firstElementChild!).position==='sticky'
     sync()
   }
   const observer=new ResizeObserver(measure)
   measure()
   observer.observe(el)
   window.addEventListener('scroll',sync,{passive:true})
   return ()=>{observer.disconnect();window.removeEventListener('scroll',sync)}
 },[])
 function jump(i:number){
   const el=section.current!
   const range=el.offsetHeight-el.firstElementChild!.clientHeight
   if(getComputedStyle(el.firstElementChild!).position!=='sticky'||range<=0){setStep(i);return}
   setStep(i)
   window.scrollBy({top:el.getBoundingClientRect().top+range*(i+.5)/steps.length,behavior:'instant'})
 }
 const pointer=useRef<{id:number,x:number,y:number}|null>(null)
 const next=(dir:number)=>select(i=>(i+dir+projects.length)%projects.length)
 return <>
  <section ref={section} className="work" aria-label="Projetos" aria-roledescription="carrossel" onKeyDown={e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();next(e.key==='ArrowRight'?1:-1)}
  }}>
   <div className="reel" data-step={step} style={{backgroundColor:`hsl(${hue} 48% ${[14,8,18,11,21,10][step]}%)`, '--accent':`hsl(${hue} 86% 79%)`} as React.CSSProperties}>
    <div className="work-tools">
     <h2>Projetos</h2>
     <div className="pagination" role="group" aria-label="Navegar pelos projetos">
      <span aria-live="polite" aria-atomic="true">
       {formatCount(index+1)} <i>/ {formatCount(projects.length)}</i>
       <progress aria-label="Projeto atual" value={index+1} max={projects.length}/>
      </span>
      <button aria-label="Projeto anterior" onClick={()=>next(-1)}><ArrowLeft/></button>
      <button aria-label="Próximo projeto" onClick={()=>next(1)}><ArrowRight/></button>
     </div>
    </div>
    <div className="story-title" aria-live="polite">
      <span>{steps[step]}</span>
      <h3 key={index+"-"+step}>{titles[step]}</h3>
    </div>
    <div className="steps" role="group" aria-label="Etapas do projeto"><button aria-label="Etapa anterior" disabled={!step} onClick={()=>jump(step-1)}><ArrowLeft size={16}/></button>{steps.map((name,i)=><button key={name} aria-label={`Etapa ${i+1}, ${name}`} aria-current={step===i?'step':undefined} onClick={()=>jump(i)}/>)}<button aria-label="Próxima etapa" disabled={step===steps.length-1} onClick={()=>jump(step+1)}><ArrowRight size={16}/></button></div>
    <div className="capture"  onPointerDown={e=>{
      if(!e.isPrimary||e.button!==0)return
      if(e.isTrusted)e.currentTarget.setPointerCapture(e.pointerId)
      pointer.current={id:e.pointerId,x:e.clientX,y:e.clientY}
    }} onPointerUp={e=>{
      if(!pointer.current||pointer.current.id!==e.pointerId||!e.isPrimary)return
      const dx=e.clientX-pointer.current.x,dy=e.clientY-pointer.current.y
      if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.2)next(dx<0?1:-1)
      pointer.current=null
    }} onPointerCancel={()=>pointer.current=null} onLostPointerCapture={()=>pointer.current=null}>
      <figure key={index} className={project.mobile ? `screens ${project.screen ?? ""}` : project.screen || "photo"} data-project={index}>
       <img draggable="false" src={project.image} alt={project.alt} loading="eager" fetchPriority="high" />
       {project.mobile && <img className="phone" draggable="false" src={project.mobile} alt="" />}
       {project.illustrated&&<figcaption>Kodava</figcaption>}
       {project.illustrated&&<small>Capa ilustrada</small>}
      </figure>
      {step===2&&<span className="flow">{flow}</span>}
    </div>
    <div className="caption" aria-live="polite" aria-atomic="true">
     <div key={index}><span>{project.type}</span><strong>{project.name}</strong></div>
     <p>{copy[step]} {project.url&&<a target="_blank" rel="noreferrer" href={project.url}>{project.linkLabel ?? 'Ver site'} <ArrowUpRight size={16}/></a>}</p>
     <a className="reference" href="#contato" onClick={()=>onReference(project.name)}>Usar como referência <ArrowDownRight size={19}/></a>
    </div>
    <div className="strip">
     {projects.map((p,i)=><button key={p.name} aria-label={p.name} title={p.name} aria-pressed={i===index} onClick={()=>select(i)}>
       <img src={p.image} loading="eager" decoding="async" fetchPriority="low" alt=""/>
     </button>)}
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
