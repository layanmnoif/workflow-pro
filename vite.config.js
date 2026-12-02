import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  base: './', // 👈 هذا السطر هو الحل الأساسي لتحميل الملفات داخل ملف الـ EXE
  server: {
    port: 3000,
    open: true
  }
});