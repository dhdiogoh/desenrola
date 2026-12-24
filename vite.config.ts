import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react()],
  define: {
    __DOMINIO_VERCEL__: JSON.stringify(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? ''),
  },
})
