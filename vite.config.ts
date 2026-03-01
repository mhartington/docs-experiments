/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import tailwindcss from '@tailwindcss/vite';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    analog({
      content: {
        highlighter: 'shiki',
        shikiOptions: {
          highlight: {
            themes: { light: 'github-light', dark: 'github-dark' },
            defaultColor: false,
          },
          highlighter: {
            additionalLangs: ['markdown', 'diff', 'mermaid', 'yaml', 'bash', 'toml'],
            themes: ['github-light', 'github-dark'],
          },
        },
      },
      // prerender: {
      //   routes: ['/blog', '/blog/2022-12-27-my-first-post'],
      // },
    }),
    tailwindcss(),
  ],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['src/test-setup.ts'],
    include: ['**/*.spec.ts'],
    reporters: ['default'],
  },
}));
