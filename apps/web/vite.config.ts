import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  resolve: {
    dedupe: ['react', 'react-dom'],   // ← this is the key line
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'react-bootstrap'],
    // Sometimes also helps:
    // exclude: ['react-bootstrap']   // try if dedupe alone doesn't work
  },
})