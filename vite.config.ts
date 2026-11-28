import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// BASE est fourni par la publication (/editions-ntsame-maquettes/a/ …) ; en local, '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.BASE || '/',
})
