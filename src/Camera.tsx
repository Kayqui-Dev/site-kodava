import { type ReactNode } from 'react'
import './camera.css'

export function Scene({id, children}: {id:string, children:ReactNode}) {
  return <div id={id} className="scene">
    <div className="pin"><div className="surface">{children}</div></div>
  </div>
}

