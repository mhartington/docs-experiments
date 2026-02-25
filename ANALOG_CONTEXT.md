AnalogJS repository context (scanned locally)

Overview
- Repository: analogjs-platform (version 2.2.2)
- Monorepo: Nx-managed, libs directory mapped to `packages`
- Package manager: pnpm (pnpm@10.4.1), Node engine: ^20 or ^22
- Docs site: `apps/docs-app` (listed in `pnpm-workspace.yaml`)
- Default Nx project: `analog-app`

Key root scripts
- dev/start: `nx serve`
- build (all): `nx run-many --target build --all --parallel=1 --exclude=astro-app`
- build:release (tagged): `nx run-many --target build --projects=tag:type:release`
- e2e: `nx run-many --target e2e --projects create-analog-e2e,analog-app-e2e-cypress --parallel=1 --exclude analog-app-e2e-playwright`
- test: `nx run-many --target test`

Core packages (purpose → name@version)
- Use Angular in Astro → `@analogjs/astro-angular@2.2.2`
  - Depends on `@analogjs/vite-plugin-angular`; peer deps: Angular 20+, RxJS, tslib
- Content rendering (Markdown, OG image helpers) → `@analogjs/content@2.2.2`
  - Peer deps span Angular 15–21, router, marked*, prism/shiki (optional), RxJS
- Full meta-framework surface (builders/generators) → `@analogjs/platform@2.2.2`
  - Depends on `@analogjs/vite-plugin-angular`, `@analogjs/vite-plugin-nitro`, `nitropack`
  - Peer deps include Nx tooling and Vite (5–8)
- Filesystem-based routing for Angular → `@analogjs/router@2.2.2`
  - Peer deps: Angular core/router (15–21), `@analogjs/content`
- Storybook integration for Angular & Vite → `@analogjs/storybook-angular@2.2.2`
  - Peer deps: Storybook 10, `@storybook/angular`, Vite (5–8), `@analogjs/vite-plugin-angular`
- Vitest builder for Angular → `@analogjs/vitest-angular@2.2.2`
  - Peer deps: `@angular-devkit/architect`, `vitest`, `@analogjs/vite-plugin-angular`
- Vite plugin for Angular (compiler/tooling) → `@analogjs/vite-plugin-angular@2.2.2`
  - Peer deps: `@angular/build` or `@angular-devkit/build-angular`; exports include `esbuild` helpers and vitest setup
- Nitro API plugin for Vite → `@analogjs/vite-plugin-nitro@2.2.2`
  - Depends on `nitropack`, `esbuild`, `radix3`, `defu`, `xmlbuilder2`
- tRPC integration (Angular/Nitro) → `@analogjs/trpc@0.5.0`
  - Peer deps: Angular 17+, `@trpc/*`, `isomorphic-fetch`, `superjson`
- Astro integration, content plugin utilities, Nx plugin, and tooling:
  - `@analogjs/astro-angular@2.2.2` (above)
  - `content-plugin@0.0.1` (internal)
  - `@analogjs/nx@0.0.1` (internal surface)
  - `@analogjs/vite-plugin-angular-tools@0.0.1` (internal surface)
  - Scaffolder: `create-analog@2.2.2` (CLI with templates for multiple Angular versions)

Apps (examples, e2e, docs)
- Core examples/apps: `analog-app`, `astro-app`, `blog-app`, `trpc-app`, `ng-app`
- Docs site: `apps/docs-app` (Docusaurus)
- E2E suites: `analog-app-e2e-cypress`, `analog-app-e2e-playwright`, `astro-app-e2e-playwright`, `blog-app-e2e-cypress`, `create-analog-e2e`, `nx-plugin-e2e`, `trpc-app-e2e-playwright`, `analog-preset-e2e`

TypeScript workspace configuration
- `tsconfig.base.json` path mappings expose package entrypoints for local development, e.g.:
  - `@analogjs/platform` → `packages/platform/src/index.ts`
  - `@analogjs/router` → `packages/router/src/index.ts` (+ server/tokens)
  - `@analogjs/vite-plugin-angular` → `packages/vite-plugin-angular/src/index.ts`
  - `@analogjs/vite-plugin-nitro` → `packages/vite-plugin-nitro/src/index.ts`
  - `@analogjs/content` (+ subpaths for resources/highlighters)
  - `@analogjs/astro-angular`, `@analogjs/trpc`, `@analogjs/vitest-angular`

Notable tech stack
- Angular v21 across the repo, Vite (5–8) for dev/build, Nitro for server
- Nx 22 orchestrates tasks; Vitest/Jest/Storybook supported
- pnpm workspace with Node 20/22 engines

Notes
- Most published packages specify `publishConfig.access=public` with provenance
- `ng-update.packageGroup` keeps the Analog packages aligned during migrations

Source scanned from: `/Users/mhartington/Github/mhartington/analog` (local)

