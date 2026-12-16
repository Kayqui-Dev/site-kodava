import { useState } from 'react'
import { ArrowUp, Plus, Accessibility } from 'lucide-react'
import { Brand, WhatsApp } from './Brand'

import {goals} from './Solutions'
import {projects} from './projects'

const questions = [
  [
    'Quanto custa um site da Kodava?',
    'De R$ 1.200 a R$ 2.000. O valor varia conforme as páginas e funções do site. Peça uma proposta pelo WhatsApp.',
  ],
  [
    'Já uso o Instagram. Por que ter um site?',
    'Quem chega pelo Instagram pode ir da bio direto aos serviços, fotos e contato, sem procurar informações em posts antigos.',
  ],
  [
    'O que preciso enviar para começar?',
    'Conte o que você vende e como recebe pedidos. Se tiver fotos, logo ou um site de referência, envie também.',
  ],
  [
    'Vou poder revisar antes de publicar?',
    'Sim. Você confere os textos, as imagens e os botões de contato no celular e no computador antes de aprovar.',
  ],
  [
    'Qual é o prazo de entrega?',
    'Depende das páginas, das funções e do material disponível. Combinamos o prazo na proposta, antes da contratação.',
  ],
  [
    'Domínio e hospedagem estão incluídos?',
    'A inclusão depende da proposta. Antes de fechar, explicamos o que está coberto e quanto custa renovar cada serviço.',
  ],
]
export function Questions() {
  const [open, setOpen] = useState<number[]>([0])
  return (
    <section className="wrap section split faq">
      <h2 data-reveal>Dúvidas <span className="editorial">frequentes</span></h2>
      <div>
        {questions.map(([q, a], i) => {
          const show = open.includes(i)
          return (
            <div className="question" data-reveal key={q}>
              <h3>
                <button
                  aria-expanded={show}
                  aria-controls={'answer' + i}
                  onClick={() => setOpen(show ? open.filter((n) => n !== i) : [...open, i])}
                >
                  {q}
                  <Plus />
                </button>
              </h3>
              <div className="answer" id={'answer' + i} aria-hidden={!show}>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

interface Order {
 reference:string
 setReference:(value:string)=>void
 goal:number
 choose:(n:number)=>void
}
export function Contact({reference,setReference,goal,choose}:Order){
 const [company,setCompany]=useState('')
 const message='Olá, Kodava! Quero um orçamento para '+(company.trim()?'o site da empresa '+company.trim():'um site')+'.'+(goal>=0?' Meu objetivo é '+goals[goal].goal+'.':' Gostaria de ajuda para escolher o tipo de site.')+(reference?' Gostei do projeto '+reference+' e quero usá-lo como referência.':'')
 return <section className="contact">
   <div className="wrap section">
    <h2 data-reveal>Peça seu <span className="editorial">orçamento.</span></h2>
    <div className="split">
     <div className="choices">
      <fieldset>
       <legend>O que você quer receber pelo site?</legend>
       {[...goals.map(o=>o.name==='Catálogo'?'Pedidos do catálogo':o.name==='Orçamentos'?'Pedidos de orçamento':o.name),'Ainda não sei'].map((name,i)=>{
        const value=i===goals.length?-1:i
        return <label key={name}><input type="radio" name="goal" checked={goal===value} onChange={()=>choose(value)}/><span>{name}</span></label>
       })}
      </fieldset>
      <label className="business">Sua empresa <span>(opcional)</span>
       <input type="text" placeholder="Nome da empresa" maxLength={80} autoComplete="organization" value={company} onChange={e=>setCompany(e.target.value)}/>
      </label>
     </div>
     <div className="summary" data-reveal>
      <label>Projeto de referência
       <select value={reference} onChange={e=>setReference(e.target.value)}>
        <option value="">Sem referência</option>
        {projects.map(p=><option key={p.name}>{p.name}</option>)}
       </select>
      </label>
      <p className="preview" aria-live="polite" aria-label="Prévia da mensagem">{message}</p>
      <WhatsApp message={message} label="Ir para o WhatsApp"/>
      <small>Revise a mensagem e toque em enviar.<br/>(11) 91909-1969</small>
     </div>
    </div>
   </div>
 </section>
}
export function Footer() {
  return (
    <footer className="wrap">
      <Brand />
      <span>São Paulo, Brasil</span>
      <a href="#inicio">
        <ArrowUp size={18} />
        Voltar ao topo
      </a>
      <button
        className="access"
        aria-label="Como navegar pelo teclado"
        onClick={() => document.querySelector('dialog')?.showModal()}
      >
        <Accessibility />
      </button>
      <dialog aria-label="Navegação pelo teclado">
        <h2>Teclado</h2>
        <p>
          Use Tab para navegar e Enter para abrir os links. As setas giram o K e movem a comparação.
          Esc fecha o menu e esta janela.
        </p>
        <form method="dialog">
          <button className="cta">Fechar</button>
        </form>
      </dialog>
    </footer>
  )
}
