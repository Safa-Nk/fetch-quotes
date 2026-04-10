import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Fix: should be 'plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: "fetch- quote", // Make sure your repo name is here!
})