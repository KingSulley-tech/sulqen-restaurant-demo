import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    // Let the contrast test read the real stylesheets.
    css: true,
    setupFiles: './src/test/setup.ts',
  },
})
