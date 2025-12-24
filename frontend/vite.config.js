import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // This tells Vite to automatically check these extensions
    extensions: ['.js', '.jsx', '.json']
  },
  server: {
    // Ensures the dev server handles changes correctly
    watch: {
      usePolling: true
    }
  }
})