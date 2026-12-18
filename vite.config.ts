import path from 'path';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// Client build → dist/. The prerender step (package.json "build") then renders
// every route to static HTML with src/entry-server.tsx.
export default defineConfig({
  base: '/',
  plugins: [react()],
  server: { port: 3000 },
  resolve: {
    alias: { '@': path.resolve(__dirname, './src') },
  },
});
