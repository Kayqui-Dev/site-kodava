import { ArrowUpRight } from 'lucide-react'
import type { PointerEvent } from 'react'
export function Brand() {
  return (
    <a className="brand" href="#inicio" aria-label="Kodava Solutions, início">
      <img src="./k.png" alt="" width="48" height="48" />
      <span>
        Kodava<small>Solutions</small>
      </span>
    </a>
  )
}
export function WhatsApp({
  compact = false, label="Pedir orçamento",
  message = 'Olá, Kodava! Quero um orçamento para o site da minha empresa.',
}: {
  compact?: boolean
  label?: string
  message?: string
}) {
  function attract(e: PointerEvent<HTMLAnchorElement>) {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = e.currentTarget,
      box = el.getBoundingClientRect()
    el.style.translate =
      (e.clientX - box.x - box.width / 2) * 0.05 +
      'px ' +
      (e.clientY - box.y - box.height / 2) * 0.13 +
      'px'
  }
  return (
    <a
      className={'cta' + (compact ? ' compact' : '')}
      href={'https://wa.me/5511919091969?text=' + encodeURIComponent(message)}
      onPointerMove={attract}
      onPointerLeave={(e) => (e.currentTarget.style.translate = '')}
      target="_blank"
      rel="noreferrer"
      aria-label={compact ? 'WhatsApp da Kodava' : label}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
        <path
          fillRule="evenodd"
          d="M12 1a10.9 10.9 0 0 0-9.5 16.3L1 23l5.84-1.52A10.96 10.96 0 1 0 12 1Zm0 1.87a9.1 9.1 0 0 1 0 18.2 9 9 0 0 1-4.9-1.44l-3.45.9.92-3.36A9.09 9.09 0 0 1 12 2.87Zm-4.03 4c-.38 0-.67.16-.94.47-.33.39-1.03 1.05-1.03 2.5 0 1.5 1.1 3 1.27 3.21.14.22 2.14 3.34 5.28 4.54 2.7 1.03 3.31.63 3.94.42.63-.22 1.95-1.02 2.17-2 .22-.98.22-1.35.15-1.55-.07-.16-.34-.26-.71-.44l-2.45-1.16c-.34-.14-.58-.19-.81.18l-1.1 1.35c-.2.23-.39.28-.75.09-1.05-.52-2.6-1.33-3.83-3.27-.22-.35-.02-.54.15-.72.43-.48.93-1.11.88-1.46-.05-.23-.78-1.91-.99-2.3-.16-.32-.34-.35-1.23-.35Z"
        />
      </svg>
      <span>{compact ? 'WhatsApp' : label}</span>
      <ArrowUpRight size={19} />
    </a>
  )
}
