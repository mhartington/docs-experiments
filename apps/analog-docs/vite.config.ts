/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import tailwindcss from '@tailwindcss/vite';
import remarkGfm from 'remark-gfm';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import {
  remarkContentPlugin,
  remarkDirectiveAdmonition,
  remarkDirectiveFiletree,
} from '@ng-docs/markdown-pipeline';

import rehypeSlug from 'rehype-slug';
import rehypeShiki from '@shikijs/rehype';
import remarkDirective from 'remark-directive';

import tsconfigPaths from 'vite-tsconfig-paths';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
    tsconfigPaths(),
    remarkContentPlugin({
      remarkPlugins: [
        remarkGfm,
        remarkDirective,
        remarkDirectiveAdmonition,
        remarkDirectiveFiletree,
      ],
      rehypePlugins: [
        rehypeSlug,
        rehypeAutolinkHeadings,
        [
          rehypeShiki,
          {
            themes: {
              light: 'github-light',
              dark: 'github-dark',
            },
          },
        ],
      ],
    }),
    analog({
      content: { highlighter: 'shiki', },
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
