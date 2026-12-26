import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  base: '/jennie-chang.github.io/',
  plugins: [react()],
})
