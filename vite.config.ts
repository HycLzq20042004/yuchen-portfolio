import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: false,
    rollupOptions: {
      output: {
        // Refresh the historical snapshot independently of the framework and UI.
        manualChunks: {
          runtime: ['react', 'react-dom/client', 'framer-motion'],
          'market-data': ['./src/data/market.json'],
        },
      },
    },
  },
})
