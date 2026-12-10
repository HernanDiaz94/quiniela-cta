import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Durante el desarrollo, /api se delega al servidor scraper (server/index.mjs).
      '/api': 'http://localhost:3001',
    },
  },
})
