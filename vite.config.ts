import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    // Tells scripts/prerender.js the name of each built file.
    manifest: true,
    // Keep photos and fonts as files the browser can load when it needs them.
    assetsInlineLimit: 0,
  },
  test: {
    environment: 'jsdom',
    // Let the contrast test read the real stylesheets.
    css: true,
    setupFiles: './src/test/setup.ts',
  },
})
