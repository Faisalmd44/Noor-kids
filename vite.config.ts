/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { audioManifest } from './scripts/vite-audio-manifest';

// Relative base so the bundle loads from file:// style origins inside the Capacitor WebView.
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss(), audioManifest()],
  build: {
    target: 'es2020',
    outDir: 'dist',
    assetsInlineLimit: 4096,
    chunkSizeWarningLimit: 1200,
  },
  test: {
    environment: 'node',
    include: ['tests/**/*.test.ts'],
  },
});
