import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// "base" must match your GitHub repo name so the site works at
// https://daikonteju.github.io/portfolio/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/portfolio/',
})
