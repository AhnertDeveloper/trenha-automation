import { svelte } from '@sveltejs/vite-plugin-svelte'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // publicado no GitHub Pages em ahnertdeveloper.github.io/trenha-automation
  base: '/trenha-automation/',
  plugins: [svelte()],
})
