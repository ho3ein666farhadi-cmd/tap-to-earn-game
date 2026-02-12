import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './',
  server: {
    host: true,     // ← این خط خیلی مهم است (دسترسی از شبکه)
    port: 5173
  }
})
