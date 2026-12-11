import { defineConfig } from 'vitest/config';
import solidPlugin from 'vite-plugin-solid';

export default defineConfig({
  plugins: [solidPlugin({ hot: false })],
  test: {
    environment: 'jsdom',
    globals: true,
    server: {
      deps: {
        inline: [/solid-js/, /@solidjs\/router/, /lucide-solid/],
      },
    },
    setupFiles: ['./src/test/setup.js'],
  },
  resolve: {
    conditions: ['development', 'browser'],
  },
});
