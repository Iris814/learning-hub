import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'

// Copy index.html -> 404.html so GitHub Pages serves the SPA on deep links.
const spaFallback = {
  name: 'spa-404',
  closeBundle() {
    try { copyFileSync(resolve('dist/index.html'), resolve('dist/404.html')) } catch (e) { void e }
  },
}

// https://vite.dev/config/
export default defineConfig(({ command }) => ({
  // Served from https://iris814.github.io/learning-hub/ in production; root in dev.
  base: command === 'build' ? '/learning-hub/' : '/',
  plugins: [react(), spaFallback],
}))
