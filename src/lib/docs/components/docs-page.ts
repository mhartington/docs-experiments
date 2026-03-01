import { Component, computed, input } from '@angular/core';
import { MarkdownComponent } from '@analogjs/content';
import type { ContentHeading } from '../services/remark-renderer.provider';
import { TocObserverService } from '../services/toc-observer.service';
import { DocsToc } from './docs-toc';
import { DocsTocCollapsed } from './docs-toc-collapsed';

/**
 * Reusable docs article template with heading TOC behavior.
 */
@Component({
  selector: 'ng-docs-page',
  imports: [MarkdownComponent, DocsToc, DocsTocCollapsed],
  providers: [TocObserverService],
  template: `
    @let pageData = page();
    @if (pageData) {
      <ng-docs-toc-collapsed [toc]="toc()" />
      <div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <article class="min-w-0 flex-1 px-4 py-6 md:px-8">
          
          <header class="mb-8 border-b border-border/70 pb-6">
            <p class="mb-2 text-sm font-medium text-primary">{{ sectionLabel() }}</p>
            <h1 class="text-3xl font-bold tracking-tight text-foreground md:text-4xl">{{ pageTitle() }}</h1>
            @if (pageDescription(); as description) {
              <p class="mt-3 max-w-2xl text-base text-muted-foreground">{{ description }}</p>
            }
          </header>

          <div #contentHost>
            <analog-markdown class="prose-docs max-w-none" [content]="pageData['content']"></analog-markdown>
          </div>
        </article>
        <ng-docs-toc [toc]="toc()" />
      </div>
    }
  `,
})
export class DocsPage {
  readonly page = input<Record<string, any> | null | undefined>(undefined);
  readonly slug = input('');
  readonly sectionLabel = input('Documentation');
  readonly toc = input<ContentHeading[]>([]);
  readonly pageTitle = computed(() => {
    const pageData = this.page();
    return pageData?.['title'] || pageData?.['attributes']?.title;
  });

  readonly pageDescription = computed(() => {
    const pageData = this.page();
    return (
      pageData?.['description'] || pageData?.['attributes']?.description || undefined
    );
  });
}
