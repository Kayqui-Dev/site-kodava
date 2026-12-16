import { useEffect, useRef, useState } from 'react'
import { UserRound, CheckCheck, CircleCheck, CodeXml, FileText, Heart, MessageCircle, MousePointer2, Send, Video, PanelsTopLeft, Share2 } from 'lucide-react'

const stages = [
 ['Conversa','O que você','quer vender?', 'No WhatsApp, você conta quem atende e o que precisa facilitar. Neste exemplo, quem procura um passeio quer ver os roteiros e reservar direto pelo celular.', 'WhatsApp', MessageCircle],
 ['Design','Você vê antes','de aprovar.', 'Desenhamos no Figma o caminho da capa até a reserva e enviamos o link. Você comenta no próprio layout. Ajustamos a proposta e, com o seu aval, começamos a programar.', 'Figma', PanelsTopLeft],
 ['Construção','Do desenho','ao código.', 'Enquanto o design revisa o layout, a equipe de desenvolvimento programa as páginas. Quem testa confere a navegação e o botão de reserva no celular e no computador. Cada ajuste volta para teste.', 'Editor', CodeXml],
 ['Apresentação','Uma visita','guiada.', 'Na reunião, compartilhamos a tela e percorremos o site com você. Mostramos como a capa apresenta o passeio, onde editar os roteiros e como conferir os pedidos. O guia reúne tudo para consultar depois.', 'Reunião', Video],
 ['Entrega','Seu site','no ar.', 'Você confere a versão final e autoriza a publicação. Entregamos o link, os acessos e o guia do site. Com o pagamento confirmado, você já pode compartilhar o site e receber pedidos.', 'Entrega', CircleCheck],
 ['Indicação','A conversa','continua.', 'Gostou do resultado e lembrou de alguém que também precisa de um site? Compartilhe o link e o contato da Kodava pelo WhatsApp. A próxima conversa começa por aí.', 'WhatsApp', Share2],
] as const

function Preview(){
 return <div className="j-preview">Passeios no mar<span>Ver roteiros ↗</span></div>
}

function Demo({index}:{index:number}){
 switch(index){
 case 0: return <>
  <div>Oi! Organizo passeios de barco. Quero mostrar os roteiros no site.</div>
  <div>E receber as reservas pelo WhatsApp. Dá pra fazer?</div>
  <div className="j-out">Sim! Vamos desenhar esse caminho. <CheckCheck/></div>
 </>
 case 1: return <>
  <div className="j-board"><Preview/><MousePointer2/> </div>
  <div className="j-line"><Send/> Protótipo enviado</div>
  <div className="j-ok"><CircleCheck/> Layout aprovado</div>
 </>
 case 2: return <>
  <div className="j-team"><span><UserRound/> Design</span> → <span><UserRound/> Código</span> → <span><UserRound/> Testes</span></div>
  <div className="j-code"><code>&lt;section&gt;<br/>　&lt;h1&gt;Passeios&lt;/h1&gt;<br/>　&lt;Reserva /&gt;<br/>&lt;/section&gt;</code><Preview/></div>
  <div className="j-tests"><span>✓ Layout</span><span>✓ Reserva</span><span>✓ Reteste</span></div>
 </>
 case 3: return <>
  <div className="j-call"><Preview/><aside><span><UserRound/> Kodava</span><span><UserRound/> Você</span></aside><MousePointer2/></div>
  <div className="j-tour"><span>Capa</span><span>Roteiros</span><span>Reserva</span></div>
  <div className="j-line"><FileText/> Guia do site · PDF</div>
 </>
 case 4: return <>
  <Preview/>
  <div className="j-line"><CircleCheck/> Publicado · acessos enviados</div>
  <div className="j-ok"><CircleCheck/> Pagamento confirmado <Heart fill="currentColor"/></div>
 </>
 default: return <>
  <div>Quem fez o site dos passeios?</div>
  <div className="j-out"><Preview/>Foi a Kodava! Vou te passar o contato.</div>
  <div className="j-out"><Share2/> Kodava <CheckCheck/></div>
 </>
 }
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
     <div className="j-window" aria-hidden="true">
      <div className="j-bar"><Icon/>{app}<small>Exemplo ilustrativo</small></div>
      <div className={'j-demo j-demo-'+i}><Demo index={i}/></div>
     </div>
    </article>)}
   <div className="j-controls" role="group" aria-label="Etapas da jornada">{stages.map(([name],i)=>
    <button key={name} aria-current={active===i?'step':undefined} aria-label={name} onClick={()=>jump(i)}>0{i+1}<span>{name}</span></button>)}</div>
  </div>
 </section>
}
