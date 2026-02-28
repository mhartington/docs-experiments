import { ContentRenderer, withContentFileLoader, withContentListLoader } from '@analogjs/content';
import { inject, Injectable, InjectionToken, Provider, signal, type Signal } from '@angular/core';
import rehypeStringify from 'rehype-stringify';
import remarkParse from 'remark-parse';
import remarkRehype from 'remark-rehype';
import { unified } from 'unified';
import { visit } from 'unist-util-visit';
import GithubSlugger from 'github-slugger';
import type { Root as HastRoot, Element, Content } from 'hast';
import type { Plugin } from 'unified';

export type ProcessorPlugin = Plugin<any[], any> | [Plugin<any[], any>, ...unknown[]];
type TableOfContentItem = { id: string; level: number; text: string };
export type ContentHeading = TableOfContentItem;

export interface WithRemarkRendererOptions {
  remarkPlugins?: ProcessorPlugin[];
  rehypePlugins?: ProcessorPlugin[];
}

export const REMARK_PLUGIN_TOKEN = new InjectionToken<ProcessorPlugin>(
  'ng-docs.remarkPlugin',
);
export const REHYPE_PLUGIN_TOKEN = new InjectionToken<ProcessorPlugin>(
  'ng-docs.rehypePlugin',
);

export function withRemarkPlugin(plugin: ProcessorPlugin): Provider {
  return { provide: REMARK_PLUGIN_TOKEN, multi: true, useValue: plugin };
}

export function withRehypePlugin(plugin: ProcessorPlugin): Provider {
  return { provide: REHYPE_PLUGIN_TOKEN, multi: true, useValue: plugin };
}

export function withRemarkRenderer(
  options: WithRemarkRendererOptions = {},
): Provider[] {
  return [
    withContentFileLoader(),
    withContentListLoader(),
    { provide: ContentRenderer, useClass: RemarkContentRendererService },
    ...(options.remarkPlugins ?? []).map((plugin) => withRemarkPlugin(plugin)),
    ...(options.rehypePlugins ?? []).map((plugin) => withRehypePlugin(plugin)),
  ];
}

@Injectable()
export class RemarkContentRendererService implements ContentRenderer {
  private readonly remarkPlugins = inject(REMARK_PLUGIN_TOKEN, {
    optional: true,
  }) as ProcessorPlugin[] | null;
  private readonly rehypePlugins = inject(REHYPE_PLUGIN_TOKEN, {
    optional: true,
  }) as ProcessorPlugin[] | null;

  private readonly headings = signal<TableOfContentItem[]>([]);
  private renderRequestId = 0;

  async render(content: string): Promise<string> {
    console.log('render', content);
    const requestId = ++this.renderRequestId;
    const headings: TableOfContentItem[] = [];
    const processor = unified().use(remarkParse);

    for (const plugin of this.remarkPlugins ?? []) {
      this.applyPlugin(processor, plugin);
    }

    processor.use(remarkRehype);

    for (const plugin of this.rehypePlugins ?? []) {
      this.applyPlugin(processor, plugin);
    }

    processor.use(this.createHeadingCollector(headings)).use(rehypeStringify);

    const result = await processor.process(content);
    if (requestId !== this.renderRequestId) {
      return String(result);
    }
    console.log('headings', headings);
    this.headings.set(headings);

    return String(result);
  }

  getContentHeadings(): TableOfContentItem[] {
    return this.headings();
  }

  getContentHeadingsSignal(): Signal<TableOfContentItem[]> {
    return this.headings.asReadonly();
  }

  // eslint-disable-next-line
  enhance() {}

  private applyPlugin(processor: any, plugin: ProcessorPlugin): void {
    if (Array.isArray(plugin)) {
      const [entry, ...options] = plugin;
      processor.use(entry, ...(options as any[]));
      return;
    }

    processor.use(plugin);
  }

  private createHeadingCollector(
    headings: TableOfContentItem[],
  ): Plugin<[], HastRoot> {
    return () => {
      const slugger = new GithubSlugger();

      return (tree) => {
        visit(tree, 'element', (node: Element) => {
          if (!/^h[1-6]$/.test(node.tagName)) {
            return;
          }

          const level = Number(node.tagName.slice(1));
          const text = this.readTextContent(node).trim();
          if (!text) {
            return;
          }

          const existingId = node.properties?.['id'];
          const id =
            typeof existingId === 'string' && existingId.length > 0
              ? existingId
              : slugger.slug(text);

          node.properties = {
            ...(node.properties ?? {}),
            id,
          };

          headings.push({ id, level, text });
        });
      };
    };
  }

  private readTextContent(node: Element): string {
    let result = '';
    const stack: Content[] = [...(node.children ?? [])];

    while (stack.length > 0) {
      const current = stack.shift();
      if (!current) {
        continue;
      }

      if (current.type === 'text') {
        result += current.value;
      } else if ('children' in current && Array.isArray(current.children)) {
        stack.unshift(...current.children);
      }
    }

    return result;
  }
}
