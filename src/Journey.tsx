import { useEffect, useRef, useState } from 'react'
import { CheckCheck, CircleCheck, CodeXml, MessageCircle, MousePointer2, Send, Video, PanelsTopLeft, Share2, Phone, Mic, ChevronRight, RotateCcw, Globe, Check } from "lucide-react"

const stages = [
 ['Conversa','O que você','quer vender?', 'No WhatsApp, você conta quem atende e o que precisa facilitar. Neste exemplo, quem procura um passeio quer ver os roteiros e reservar direto pelo celular.', 'WhatsApp', MessageCircle],
 ['Design','Você vê antes','de aprovar.', 'Desenhamos no Figma o caminho da capa até a reserva e enviamos o link. Você comenta no próprio layout. Ajustamos a proposta e, com o seu aval, começamos a programar.', 'Figma', PanelsTopLeft],
 ['Construção','Do desenho','ao código.', 'Enquanto o design revisa o layout, a equipe de desenvolvimento programa as páginas. Quem testa confere a navegação e o botão de reserva no celular e no computador. Cada ajuste volta para teste.', 'Código', CodeXml],
 ['Apresentação','Uma visita','guiada.', 'Na reunião, compartilhamos a tela e percorremos o site com você. Mostramos como a capa apresenta o passeio, onde editar os roteiros e como conferir os pedidos. O guia reúne tudo para consultar depois.', 'Reunião', Video],
 ['Entrega','Seu site','no ar.', 'Você confere a versão final e autoriza a publicação. Entregamos o link, os acessos e o guia do site. Com o pagamento confirmado, você já pode compartilhar o site e receber pedidos.', 'Entrega', CircleCheck],
 ['Indicação','A conversa','continua.', 'Gostou do resultado e lembrou de alguém que também precisa de um site? Compartilhe o link e o contato da Kodava pelo WhatsApp. A próxima conversa começa por aí.', 'Indicação', Share2],
] as const

function Face({alt=false}:{alt?:boolean}){
 const skin=alt?'#b96541':'#ffb88d'
 return <svg className="j-face" viewBox="0 0 80 80" aria-hidden>
  <rect width="80" height="80" fill={alt?'#ffc76b':'#9ce5ff'}/>
  {alt?<path fill="#331e2a" d="M17 44Q4 38 13 26Q7 16 23 13Q27 1 41 8Q56 1 60 15Q77 20 66 39Z"/>:
  <path fill="#192444" d="M9 70Q14 54 14 35C10 -5 65 -4 65 31L73 72Z"/>}
  <path fill={alt?'#3533ac':'#007a79'} d="M2 84Q6 59 40 59T78 84"/>
  <path stroke={skin} strokeWidth="14" strokeLinecap="round" d="M40 51v11"/>
  <path fill={skin} d="M19 32Q34 29 42 17Q48 27 61 28V42C61 68 19 68 19 42Z"/>
  <path stroke="#251a32" strokeWidth="4" strokeLinecap="round" d="M31 37v2m18-2v2"/>
  <path fill="white" d="M32 47h16q-8 12-16 0"/>
  {alt?<path fill="none" stroke="#30213c" strokeWidth="2" d="M23 38a8 8 0 1 0 16 0a8 8 0 1 0-16 0M41 38a8 8 0 1 0 16 0a8 8 0 1 0-16 0M39 38h2"/>:<path stroke="#ffdf73" strokeWidth="4" strokeLinecap="round" d="M18 45v6m44-6v6"/>}
 </svg>
}

const actions=['Enviar mensagem','Aprovar design','Rodar testes','Próximo slide','Simular entrega','Conectar pessoas']
const slides=[['Mar aberto','Reservar passeio'],['Roteiros','Ilha Azul · 3h'],['Pedidos','2 reservas hoje']]
function Demo({index:i,app,Icon}:{index:number,app:string,Icon:typeof Video}){
 const ref=useRef<HTMLButtonElement>(null)
 const [run,replay]=useState(0)
 const [slide,setSlide]=useState(0)
 const manual=useRef(false)
 useEffect(()=>{
  const observer=new IntersectionObserver(([entry])=>{
   manual.current=false
   setSlide(0)
   replay(entry.isIntersecting?1:0)
  },{threshold:.45})
  observer.observe(ref.current!)
  return ()=>observer.disconnect()
 },[])
 useEffect(()=>{
  if(!run||i!==3||manual.current||matchMedia('(prefers-reduced-motion: reduce)').matches)return
  const timers=[1,2].map(n=>window.setTimeout(()=>setSlide(n),n*1900))
  return ()=>timers.forEach(clearTimeout)
 },[run,i])
 function play(){
  manual.current=true
  if(i===3)setSlide(n=>(n+1)%3)
  replay(n=>n+1)
 }
 const Action=i===3?ChevronRight:RotateCcw
 return <button ref={ref} type="button" className={'j-window scene'+i}
  aria-label={'Demonstração de '+app+'. '+actions[i]}
  onClick={play} onPointerEnter={e=>{if(e.pointerType==='mouse'&&run)play()}}>
  <span className="j-bar"><Icon/>{app}<small>{actions[i]} <Action/></small></span>
  <span key={run} className={'j-demo'+(run?' playing':'')} aria-hidden>
   {i===0&&<>
    <span className="incoming"><Face/><span>O que você precisa?</span></span>
    <span className="outgoing"><span>Quero reservas pelo celular! <CheckCheck/></span></span>
    <span className="compose"><span>Quero reservas pelo celular!</span><Send/></span>
   </>}
   {i===1&&<>
    <span className="artboard" data-title="Mar aberto">
     <span className="drag">Reservar passeio<MousePointer2/></span>
    </span>
    <span className="approved"><CircleCheck/> Aprovado</span>
   </>}
   {i===2&&<>
    <code><span><b>const</b> site = {'{'}</span><span>　rota: <em>"/passeios"</em>,</span><span>　reserva: <b>true</b></span><span>{'}'}</span></code>
    <span className="checks">{['Menu','Celular','Reserva'].map(t=><span key={t}><CircleCheck/> {t}</span>)}</span>
   </>}
   {i===3&&<>
    <span className="meeting">
     <span className="artboard" key={slide} data-title={slides[slide][0]}><small>{slides[slide][1]}</small></span>
     <span className="people"><Face/><Face alt/></span>
    </span>
    <span className="callbar"><Mic/><Video/><Phone/> <span>{slide+1} / 3 <ChevronRight/></span></span>
   </>}
   {i===4&&<>
    <span className="receipt"><Globe/><strong>Site no ar!</strong><span><Check/> Pagamento confirmado</span></span>
    {Array.from({length:24},(_,n)=><i key={n} style={{left:(n*37%100)+'%',animationDelay:(.55+n%7*.08)+'s'}}/>)}
   </>}
   {i===5&&<>
    <span className="network"><span><Face/>Você</span><span className="link"><Share2/></span><span><Face alt/>Amigo</span></span>
    <span className="sent"><CheckCheck/> Contato da Kodava enviado</span>
   </>}
  </span>
  {i===3&&<span className="j-reader" aria-live="polite">{slides[slide].join(', ')}</span>}
 </button>
}

export function Journey(){
 const root=useRef<HTMLElement>(null)
 const [active,setActive]=useState(0)
 useEffect(()=>{
  const el=root.current!
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries) entry.target.toggleAttribute("data-visible",entry.isIntersecting)
  },{rootMargin:"-25% 0px"})
  el.querySelectorAll("article").forEach(article=>observer.observe(article))
  const update=()=>{
   const range=el.offsetHeight-el.firstElementChild!.clientHeight
   if(range>0) setActive(Math.max(0,Math.min(stages.length-1,Math.floor(-el.getBoundingClientRect().top*stages.length/range))))
  }
  update()
  window.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  return ()=>{observer.disconnect();window.removeEventListener('scroll',update);window.removeEventListener('resize',update)}
 },[])
 function jump(i:number){
  const el=root.current!
  const range=el.offsetHeight-el.firstElementChild!.clientHeight
  window.scrollBy({top:el.getBoundingClientRect().top+range*(i+.5)/stages.length,behavior:'instant'})
 }
 return <section className="journey" ref={root} aria-label="Jornada do cliente">
  <div className="j-stage">
   {stages.map(([name,title,accent,body,app,Icon],i)=>
    <article key={name} data-active={active===i}>
     <div className="j-copy">
      <strong>Jornada do cliente　/　0{i+1} · {name}</strong>
      <h3>{title} <em>{accent}</em></h3>
      <p>{body}</p>
     </div>
     <Demo index={i} app={app} Icon={Icon}/>
    </article>)}
   <div className="j-controls" role="group" aria-label="Etapas da jornada">{stages.map(([name],i)=>
    <button key={name} aria-current={active===i?'step':undefined} aria-label={name} onClick={()=>jump(i)}>0{i+1}<span>{name}</span></button>)}</div>
  </div>
 </section>
}
