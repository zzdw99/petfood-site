import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // 相对路径，使构建产物可直接通过 file:// 双击打开（离线运行）
  base: './',
  plugins: [react()],
})
