import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Subruta del repositorio en GitHub Pages
  base: '/M5_tailwindFinal/',
  plugins: [react(), tailwindcss()],
})
