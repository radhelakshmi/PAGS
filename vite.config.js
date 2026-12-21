import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'node:path'
export default defineConfig({
  plugins: [react()],
  base: '/PAGS/',
  build: { rollupOptions: { input: { main: resolve(process.cwd(), 'index.html'), vision: resolve(process.cwd(), 'vision.html') } } }
})
