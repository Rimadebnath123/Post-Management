import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Standard Vite configuration for React development
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: true, // Fail if port 5173 is already in use
  }
})
