import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: '/demo/pet-care/',      
  build: {
    outDir: 'dist/demo/pet-care', 
    emptyOutDir: true            
  }
})
