import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()], // 只保留核心vue插件
  build: {
    rollupOptions: {
      external: ['fsevents']
    }
  }
})

