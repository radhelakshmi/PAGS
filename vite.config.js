import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
export default defineConfig({
  plugins: [react()],
  // For a GitHub repository named princess-anshi-girls-school:
  // set base: '/princess-anshi-girls-school/' before deploying to GitHub Pages.
  base: '/PAGS/'
})