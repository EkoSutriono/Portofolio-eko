import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [
    react(),
    {
      // Keep direct gallery links working on static hosts without SPA rewrites.
      name: 'gallery-entry',
      apply: 'build',
      enforce: 'post',
      generateBundle(_, bundle) {
        this.emitFile({ type: 'asset', fileName: 'v2/index.html', source: bundle['index.html'].source })
      },
    },
  ],
})
