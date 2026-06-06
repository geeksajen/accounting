import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: './', // 相對路徑，讓 GitHub Pages 任意子路徑都正常運作
})
