# Remark/Rehype Markdown Renderer Context

## Goal
- Replace Analog's build-time markdown rendering in this app with a custom Vite plugin based on `remark`/`rehype`.
- Keep the implementation app-scoped and easy to expand with additional `remark`/`rehype` plugins.
- Design as "A now, B-ready":
  - A now: inline plugin arrays in `vite.config.ts`.
  - B-ready later: internal resolver seam for future preset/factory support.

## Current Integration
- Plugin file: `vite/remark-content-plugin.ts`
- Vite wiring: `vite.config.ts`
- Registration order:
  - `remarkContentPlugin(...)` runs before `analog(...)`.
  - Plugin uses `enforce: 'pre'` and handles modules that include `analog-content-file=true`.

## Why this hook works
- Analog content route/file imports are generated with `?analog-content-file=true`.
- Intercepting that module load lets us swap markdown parsing without changing runtime content APIs.
- Analog still handles content file list/frontmatter extraction (`analog-content-list=true`) and route/file discovery.

## Contract that must remain stable
- Export format expected by Analog runtime:
  - `export default "---\\n<frontmatter>\\n---\\n\\n<rendered-html>"`
- Frontmatter and body are still parsed later by `@analogjs/content` helpers.
- If this string format changes, route metadata/content resolution can break.

## Current Plugin API
- `remarkPlugins?: PluggableList`
- `rehypePlugins?: PluggableList`
- `enabled?: (id: string) => boolean`

The implementation uses an internal `resolvePipeline(options)` helper as the future extension point.

## Future "B" path (no breaking change)
- Add optional `preset` / `createPreset()` support in options.
- Merge preset-provided plugins with inline arrays using deterministic ordering.
- Keep `resolvePipeline()` as the sole place where options are normalized.

## Notes and Guardrails
- Keep Analog `content.highlighter` configured if you still rely on other Analog content plugin behaviors.
- Avoid enabling two independent markdown renderers for the same module ID.
- Preserve HTML passthrough behavior intentionally (`allowDangerousHtml`) unless stricter sanitization is desired.
- If adding `rehype-raw` later, verify safety and rendering differences for embedded HTML.

## Suggested validation
- Markdown route pages still render.
- `src/content/**` content lookups still resolve correctly.
- Frontmatter-based title/meta still works.
- Heading IDs and anchors behave as expected after adding/removing plugins.
