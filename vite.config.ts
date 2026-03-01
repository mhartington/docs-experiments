/// <reference types="vitest" />

import { defineConfig } from 'vite';
import analog from '@analogjs/platform';
import tailwindcss from '@tailwindcss/vite';
import remarkGfm from 'remark-gfm';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import { remarkContentPlugin } from './vite/remark-content-plugin';
import rehypeSlug from 'rehype-slug';
import rehypeShiki from '@shikijs/rehype';
import remarkDirective from 'remark-directive';
import { remarkDirectiveAdmonition } from './vite/remark-directive-admonition';
import { remarkDirectiveFiletree } from './vite/remark-directive-filetree';
// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  build: {
    target: ['es2020'],
  },
  resolve: {
    mainFields: ['module'],
  },
  plugins: [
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
      content: {
        highlighter: 'shiki',
        shikiOptions: {
          highlight: {
            themes: { light: 'github-light', dark: 'github-dark' },
            defaultColor: false,
          },
          highlighter: {
            additionalLangs: [
              'markdown',
              'diff',
              'mermaid',
              'yaml',
              'bash',
              'toml',
            ],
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
