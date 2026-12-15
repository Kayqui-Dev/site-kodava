import { defineConfig } from 'vite'
export default defineConfig({
  base: './',
  build: { rolldownOptions: { output: { codeSplitting: false } } },
  server: { watch: { ignored: ['**/contexto/**', '**/qa/**', '**/*.log'] } },
})
