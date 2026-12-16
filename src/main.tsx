document.documentElement.classList.add('js')
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './style.css'

const root = document.getElementById('root')!
if (root.hasChildNodes()) hydrateRoot(root, <App />)
else createRoot(root).render(<App />)
import './motion.css'
import './showcase.css'
import './tide.css'
import './story.css'
import './journey.css'
import './passage.css'
