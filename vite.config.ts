import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

const srcRoot = path.resolve(process.cwd(), 'src');

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [{ find: '@', replacement: srcRoot }],
  },
  server: {
    port: 5173,
    host: true,
  },
});
