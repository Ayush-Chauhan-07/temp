import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html')
      },
      output: {
        // Copy document sandbox code as-is
        assetFileNames: (assetInfo) => {
          return 'assets/[name]-[hash][extname]';
        }
      }
    },
    // Copy documentSandbox folder to dist
    copyPublicDir: true
  },
  publicDir: 'public',
  server: {
    port: 5173,
    cors: true
  }
});
