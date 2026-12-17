import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  base:"/Digital-diary-project/",
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true
  }
})
