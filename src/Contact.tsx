import { useState, useRef, type FormEvent } from 'react'
import { ArrowUp, Plus, RotateCcw, Accessibility, MessageCircle } from 'lucide-react'
import { Brand, WhatsApp } from './Brand'

const brl = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
export function Calculator() {
  const [missed, setMissed] = useState(''),
    [value, setValue] = useState('')
  const invalid = !!missed && !/^\d{1,5}$/.test(missed)
  const invalidPrice = !!value && !/^\d{1,7}([,.]\d{1,2})?$/.test(value)
  const total =
    missed && value && !invalid && !invalidPrice
      ? brl.format(Number(missed) * Number(value.replace(',', '.')))
      : null
  return (
    <section id="simular" className="calculator">
      <div className="wrap section split">
        <div>
          <h2 data-reveal>Quanto custa perder clientes?</h2>
          <p>
            Use sua estimativa de quantas pessoas desistiram de comprar por não encontrar
            informações online.
          </p>
        </div>
        <div className="calc-fields">
          <label>
            Quantos clientes você perde por mês?
            <input
              inputMode="numeric"
              value={missed}
              aria-invalid={invalid}
              aria-describedby="count-error"
              onChange={(e) => setMissed(e.target.value)}
              placeholder="Número de clientes"
            />
          </label>
          <span role="alert" id="count-error">
            {invalid ? 'Use um número inteiro de até cinco dígitos.' : ''}
          </span>
          <label>
            Quanto vale uma venda, em média?
            <input
              inputMode="decimal"
              value={value}
              aria-invalid={invalidPrice}
              aria-describedby="price-error"
              onChange={(e) => setValue(e.target.value)}
              placeholder="Valor em reais"
            />
          </label>
          <span role="alert" id="price-error">
            {invalidPrice
              ? 'Digite o valor sem pontos de milhar, com até sete dígitos e duas casas decimais.'
              : ''}
          </span>
          <div className="result">
            <span>Vendas em potencial por mês</span>
            <output key={total} aria-live="polite">
              {total ?? 'R$ …'}
            </output>
            <button
              type="button"
              disabled={!value && !missed}
              aria-label="Limpar simulador"
              onClick={() => {
                setValue('')
                setMissed('')
              }}
            >
              <RotateCcw size={20} />
            </button>
          </div>
          <p>Clientes × valor médio. A simulação não prevê o retorno do site.</p>
        </div>
      </div>
    </section>
  )
}

const questions = [
  [
    'Quanto custa um site da Kodava?',
    'De R$ 1.200 a R$ 2.000. Conte o que você precisa para receber um orçamento pelo WhatsApp.',
  ],
  [
    'O que posso mostrar no meu site?',
    'Seus serviços, fotos, localização e formas de atendimento. O botão de WhatsApp leva o cliente direto à conversa.',
  ],
  [
    'Já tenho Instagram. Pra que ter um site?',
    'Com um link, o cliente vê o que você oferece e como pedir um orçamento, sem precisar procurar entre as publicações.',
  ],
  [
    'Como acompanho a criação?',
    'Primeiro conversamos sobre sua empresa. Você vê a proposta visual e aprova o site antes da publicação.',
  ],
  [
    'Quanto tempo leva para ficar pronto?',
    'FALTA INFORMAR o prazo de entrega. Consulte a Kodava sobre o seu projeto.',
  ],
  [
    'Domínio e hospedagem estão incluídos?',
    'FALTA INFORMAR se o orçamento cobre esses serviços e quanto custa a renovação.',
  ],
]
export function Questions() {
  const [open, setOpen] = useState<number[]>([0])
  return (
    <section id="duvidas" className="wrap section split faq">
      <h2 data-reveal>Dúvidas frequentes</h2>
      <div>
        {questions.map(([q, a], i) => {
          const show = open.includes(i)
          return (
            <div className="question" key={q}>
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

export function Contact() {
  const [company, setCompany] = useState(''),
    [need, setNeed] = useState(''),
    [preview, setPreview] = useState(''),
    [error, setError] = useState(false)
  const field = useRef<HTMLInputElement>(null)
  function prepare(e: FormEvent) {
    e.preventDefault()
    if (!company.trim()) {
      setError(true)
      field.current?.focus()
      return
    }
    setPreview(
      'Olá, Kodava! Quero um orçamento para o site da empresa ' +
        company.trim() +
        '.' +
        (need.trim() ? ' ' + need.trim() : ''),
    )
  }
  return (
    <section className="contact" id="contato">
      <div className="wrap section split">
        <div>
          <h2 data-reveal>
            Vamos criar <span className="editorial">seu site?</span>
          </h2>
          <p>Fale com a Kodava pelo WhatsApp.</p>
          <a className="phone" href="https://wa.me/5511919091969" target="_blank" rel="noreferrer">
            (11) 91909-1969
          </a>
        </div>
        <form onSubmit={prepare} onChange={() => setPreview('')} noValidate>
          <label>
            Nome da empresa (obrigatório)
            <input
              ref={field}
              required
              maxLength={80}
              aria-describedby="company-error"
              aria-invalid={error}
              autoComplete="organization"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value)
                setError(false)
              }}
            />
          </label>
          <span id="company-error" role="alert">
            {error ? 'Escreva o nome da sua empresa para montar a mensagem.' : ''}
          </span>
          <label>
            O que você quer mostrar no site?
            <textarea
              rows={2}
              value={need}
              maxLength={350}
              onChange={(e) => setNeed(e.target.value)}
            />
          </label>
          <p>Demonstração local. Você revisa a mensagem e decide se quer enviá-la no WhatsApp.</p>
          {!preview && (
            <button className="cta" type="submit">
              <MessageCircle size={20} />
              Prévia da mensagem
            </button>
          )}
          <div role="status">{preview && <p className="preview">{preview}</p>}</div>
          {preview && <WhatsApp message={preview} />}
        </form>
      </div>
    </section>
  )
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
