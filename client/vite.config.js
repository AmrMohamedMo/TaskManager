import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/* global process */
const apiTarget = process.env.VITE_API_PROXY_TARGET ?? 'http://localhost:5000';

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  server: {
    host: true,
    port: 5173,
    watch: {
      usePolling: true,
    },
    proxy: {
      '/api': { target: apiTarget, changeOrigin: true },
    },
  },
  plugins: [react()],
});
