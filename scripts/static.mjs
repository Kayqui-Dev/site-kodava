// Keep pre-rendered HTML and a classic script alongside it for local file:// previews.
import { build } from 'vite'
import { renderToString } from 'react-dom/server'
import { createElement } from 'react'
import { readFileSync, writeFileSync } from 'node:fs'
await build({ build: { ssr: 'src/App.tsx', outDir: '.render', copyPublicDir: false } })
const { App } = await import('../.render/App.js')
const html = readFileSync('dist/index.html', 'utf8')
  .replace(/type="module" crossorigin/g, 'defer')
  .replace(/rel="stylesheet" crossorigin/g, 'rel="stylesheet"')
  .replace(
    '<div id="root"></div>',
    () => '<div id="root">' + renderToString(createElement(App)) + '</div>',
  )
writeFileSync('dist/index.html', html)
writeFileSync(
  'dist/404.html',
  html
    .replace('<head>', '<head><base href="/">')
    .replace(/<script[^>]*><\/script>/g, '')
    .replace(
      /<body>[\s\S]*<\/body>/,
      '<body><main class="wrap missing"><h1>Essa página não existe.</h1><a href="/" class="cta">Voltar ao início</a></main></body>',
    ),
)
