import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';

export default defineConfig({
  // مسارات نسبية علشان الـ build يشتغل من أي مكان (دومين أو فولدر فرعي)
  base: './',
  plugins: [react()],
  // ملف الـ 3D (three.js) كبير لوحده وده طبيعي — بيتحمّل بعد ما الصفحة تفتح
  build: { chunkSizeWarningLimit: 1000 },
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
});
