/// <reference types="vitest" />
import path from 'node:path';

import generouted from '@generouted/react-router/plugin';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), generouted()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  optimizeDeps: {
    exclude: ['lucide-react'],
  },
  test: {
    exclude: ['**/supabase/**', '**/node_modules/**', '**/dist/**'],
  },
});
