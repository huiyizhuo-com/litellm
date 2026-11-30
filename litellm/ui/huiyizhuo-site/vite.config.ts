import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
  build: { assetsDir: 'site-assets' },
  server: {
    proxy: {
      '/ui': 'https://preview.huiyizhuo.com',
      '/litellm-asset-prefix': 'https://preview.huiyizhuo.com',
      '/health': 'https://preview.huiyizhuo.com',
    },
  },
  test: { environment: 'jsdom', include: ['src/**/*.test.tsx'], restoreMocks: true },
});
