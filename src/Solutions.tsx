import {ArrowDownRight, ArrowUpRight, Images, BookOpen, CalendarDays} from 'lucide-react'
import {useState} from 'react'
export const goals=[
 {name:'Orçamentos',icon:Images,goal:'receber pedidos de orçamento',text:'Reunimos fotos dos seus trabalhos por serviço. Assim, o cliente pode mostrar qual deles quer usar como referência.', title:'Serviços em vidro',button:'Pedir orçamento',image:'./emporioglass.webp',example:'Empório Glass'},
 {name:'Catálogo',icon:BookOpen,goal:'mostrar um catálogo e receber pedidos',text:'Em vez de mandar fotos a cada conversa, envie um link. Organizamos seus produtos por categoria, com acesso ao WhatsApp.',title:'Açaí artesanal',button:'Ver cardápio',image:'./acai-puro.webp',example:'Açaí Puro'},
 {name:'Agendamentos',icon:CalendarDays,goal:'receber solicitações de agendamento',text:'Colocamos o botão de contato junto aos serviços. O cliente escolhe o atendimento e combina o horário com você pelo WhatsApp.',title:'Corte e barba',button:'Consultar horários',image:'./fade-1200.webp',example:'BRUTUS'}
]
export function Solutions({choose}:{choose:(goal:number)=>void}){
 const [tab,show]=useState(0)
 const option=goals[tab]
 return <section className="solutions">
  <div className="section wrap split">
   <div>
    <h2 data-reveal>Como a Kodava <span className="editorial">pode ajudar?</span></h2>
    <div className="tabs" role="group" aria-label="Exemplos de uso">
     {goals.map(({name,icon:Icon},i)=><button key={name} aria-pressed={tab===i} onClick={()=>show(i)}><Icon size={20}/>{name}</button>)}
    </div>
    <p key={tab} aria-live="polite">{option.text}</p>
    <a className="request" href="#contato" onClick={()=>choose(tab)}>Quero essa opção <ArrowDownRight size={20}/></a>
   </div>
   <div className={'demo demo-'+tab} data-reveal>
    <div className="device">
     <div key={tab}>
      <img loading="lazy" alt="" src={option.image}/>
      <span>{option.example}</span>
      <strong>{option.title}</strong>
      <span>{option.button} <ArrowUpRight size={18}/></span>
     </div>
    </div>
    <small>Exemplo ilustrativo</small>
   </div>
  </div>
 </section>
}

export function Process(){
 return <section className="process">
   <div className="wrap section split">
    <h2 data-reveal>Da conversa <span className="editorial">ao site no ar.</span></h2>
    <ol>
     {[
     ['Objetivo e orçamento','Conte pelo WhatsApp o que você vende e quem atende. Combinamos o que entra no site, o valor e o prazo.'],
     ['Texto e design','A Kodava organiza textos e fotos no estilo da sua marca. Você vê a proposta e indica o que ajustar.'],
     ['Revisão e publicação','Você testa o site no celular e no computador. Publicamos depois da sua aprovação.']
     ].map(([title,detail],i)=><li key={title} data-reveal><span>0{i+1}</span><div><h3>{title}</h3><p>{detail}</p></div></li>)}
    </ol>
   </div>
   <svg className="currents" aria-hidden="true" viewBox="0 0 1200 360" preserveAspectRatio="none">
    {Array.from({length:25},(_,i)=><path key={i} d={`M-20 ${100+i*8} Q250 ${390-i*10} 555 ${240+i*7} T1300 ${310-i*6}`}/>)}
   </svg>
 </section>
}
