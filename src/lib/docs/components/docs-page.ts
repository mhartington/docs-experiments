import { afterNextRender, Component, Injector, computed, effect, inject, input, runInInjectionContext, type AfterRenderRef, type Signal } from '@angular/core';
import { ContentRenderer, MarkdownComponent } from '@analogjs/content';
import { JsonPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
/**
 * Reusable docs article template with heading TOC behavior.
 */
@Component({
  selector: 'ng-docs-page',
  imports: [MarkdownComponent, JsonPipe, RouterLink],
  template: `
    @let pageData = page();
    @if (pageData) {
      <div class="grid grid-cols-1 gap-10 xl:grid-cols-[minmax(0,1fr)_15rem]">
        <article class="min-w-0">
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
        <!-- <pre>{{ toc() | json }}</pre> -->
        <!-- @if (toc().length > 0) {
          <aside class="hidden xl:block">
            <div class="sticky top-24">
              <p class="mb-3 text-sm font-semibold text-foreground">On this page</p>
              <nav aria-label="Table of contents">
                <ul class="space-y-1 border-l border-border/70">
                  @for (heading of toc(); track heading.id) {
                    <li>
                      <a
                      [routerLink]="[]"
                      [fragment]="heading.id"
                        class="block border-l-2 border-transparent py-1 pr-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        [style.padding-left.rem]="0.75 + ((heading.level - 2) * 0.6)"

                      >
                        {{ heading.text }}
                      </a>
                    </li>
                  }
                </ul>
              </nav>
            </div>
          </aside>
        } -->
      </div>
    }
  `,
})
export class DocsPage {
  private readonly renderer = inject(ContentRenderer);

  // readonly toc = this.renderer.();

  readonly page = input<Record<string, any> | null | undefined>(undefined);
  readonly slug = input('');
  readonly sectionLabel = input('Documentation');

  // private readonly headingsSignal = this.resolveHeadingsSignal();
  // readonly toc = computed(() =>
  //   this.headingsSignal().filter((heading) => heading.level >= 2 && heading.level <= 4)
  // );




  readonly pageTitle = computed(() => {
    const pageData = this.page();
    return pageData?.['title'] || pageData?.['attributes']?.title
  });
  readonly pageDescription = computed(() => {
    const pageData = this.page();
    return pageData?.['description'] || pageData?.['attributes']?.description || undefined;
  });

  constructor() {
    // TODO TOC is not updating reliably.
    // Ask Brandon is if he has any ideas
  //   effect(() => {
  //     const page = this.page();
  //     if (!page?.['content']) {
  //       this.refreshRef?.destroy();
  //       return;
  //     }

  //     this.refreshRef?.destroy();
  //     this.refreshRef = runInInjectionContext(this.injector, () =>
  //       afterNextRender(() => {
  //         void this.renderer.render(page['content']);
  //       })
  //     );
  //   });
  // }

  // private resolveHeadingsSignal(): Signal<Array<{ id: string; level: number; text: string }>> {
  //   const maybeSignalRenderer = this.renderer as ContentRenderer & {
  //     getContentHeadingsSignal?: () => Signal<Array<{ id: string; level: number; text: string }>>;
  //   };

  //   if (maybeSignalRenderer.getContentHeadingsSignal) {
  //     return maybeSignalRenderer.getContentHeadingsSignal();
  //   }

  //   return computed(() => this.renderer.getContentHeadings());
  }
}
