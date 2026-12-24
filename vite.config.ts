import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// En ligne, le site est servi sur https://johanna1506.github.io/noel/ ; en local, il reste à la racine.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/noel/' : '/',
  plugins: [react()],
}))
