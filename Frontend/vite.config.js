// frontend/vite.config.js

import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueDevTools from 'vite-plugin-vue-devtools';

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    vueDevTools(),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  //  THÊM KHỐI SERVER VÀ PROXY NÀY
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000', // Server Express Backend của bạn
        changeOrigin: true, // Quan trọng cho việc hosting
        secure: false, // Dùng false nếu Backend không có SSL
      },
    },
  },
});