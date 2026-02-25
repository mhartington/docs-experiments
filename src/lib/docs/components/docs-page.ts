import { afterNextRender, Component, ElementRef, Injector, OnDestroy, ViewChild, computed, effect, inject, input, runInInjectionContext, signal, type AfterRenderRef } from '@angular/core';
import { MarkdownComponent } from '@analogjs/content';

/**
 * Reusable docs article template with heading TOC behavior.
 */
@Component({
  selector: 'ng-docs-page',
  imports: [MarkdownComponent],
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

        @if (headings().length > 0) {
          <aside class="hidden xl:block">
            <div class="sticky top-24">
              <p class="mb-3 text-sm font-semibold text-foreground">On this page</p>
              <nav aria-label="Table of contents">
                <ul class="space-y-1 border-l border-border/70">
                  @for (heading of headings(); track heading.id) {
                    <li>
                      <a
                        [href]="'#' + heading.id"
                        class="block border-l-2 border-transparent py-1 pr-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
                        [class.border-primary]="activeHeadingId() === heading.id"
                        [class.text-foreground]="activeHeadingId() === heading.id"
                        [style.padding-left.rem]="0.75 + ((heading.level - 2) * 0.6)"
                        (click)="onTocClick($event, heading.id)"
                      >
                        {{ heading.text }}
                      </a>
                    </li>
                  }
                </ul>
              </nav>
            </div>
          </aside>
        }
      </div>
    }
  `,
})
export class DocsPage implements OnDestroy {
  @ViewChild('contentHost') private contentHost?: ElementRef<HTMLElement>;
  private readonly injector = inject(Injector);
  private lastProcessedContentKey = '';

  readonly page = input<Record<string, any> | null | undefined>(undefined);
  readonly slug = input('');
  readonly sectionLabel = input('Documentation');

  headings = signal<Array<{ id: string; text: string; level: number }>>([]);
  readonly activeHeadingId = signal('');
  readonly pageTitle = computed(() => {
    const pageData = this.page();
    return pageData?.['title'] || pageData?.['attributes']?.title || this.humanizeSlug(this.slug());
  });
  readonly pageDescription = computed(() => {
    const pageData = this.page();
    return pageData?.['description'] || pageData?.['attributes']?.description || undefined;
  });
  private tocObserver?: IntersectionObserver;
  private headingRefreshHandle?: AfterRenderRef;

  constructor() {
    effect(() => {
      const pageData = this.page();
      if (!pageData) {
        this.lastProcessedContentKey = '';
        this.headings.set([]);
        this.activeHeadingId.set('');
        this.disconnectObserver();
        return;
      }

      const content = pageData['content'];
      const contentKey = `${this.slug()}::${typeof content === 'string' ? content : JSON.stringify(content ?? {})}`;
      if (contentKey === this.lastProcessedContentKey) {
        return;
      }
      this.lastProcessedContentKey = contentKey;
      this.scheduleHeadingRefresh();
    });
  }

  ngOnDestroy(): void {
    this.disconnectObserver();
    this.headingRefreshHandle?.destroy();
  }

  onTocClick(event: Event, id: string): void {
    event.preventDefault();
    if (typeof document === 'undefined') {
      return;
    }
    const element = document.getElementById(id);
    if (!element) {
      return;
    }
    this.activeHeadingId.set(id);
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    if (typeof history !== 'undefined') {
      history.replaceState(null, '', `#${id}`);
    }
  }

  private scheduleHeadingRefresh(): void {
    this.headingRefreshHandle?.destroy();
    // Wait for Angular's next render pass before querying generated markdown headings.
    this.headingRefreshHandle = runInInjectionContext(this.injector, () =>
      afterNextRender(() => {
        this.collectHeadingsFromContent();
      })
    );
  }

  private collectHeadingsFromContent(): void {
    const host = this.contentHost?.nativeElement;
    if (!host) {
      return;
    }

    const headingElements = Array.from(host.querySelectorAll('h2, h3, h4')) as HTMLElement[];
    const usedIds = new Set<string>();
    const collected = headingElements
      .map((heading) => {
        const text = (heading.textContent || '').trim();
        const level = Number.parseInt(heading.tagName.slice(1), 10) || 2;
        const id = this.ensureHeadingId(heading, text, usedIds);
        return { id, text, level };
      })
      .filter((heading) => heading.text.length > 0);

    this.headings.set(collected);
    this.activeHeadingId.set(collected[0]?.id || '');
    this.startHeadingObserver(headingElements);
  }

  private startHeadingObserver(elements: HTMLElement[]): void {
    this.disconnectObserver();
    if (!elements.length || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.tocObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible.length) {
          this.activeHeadingId.set((visible[0].target as HTMLElement).id);
        }
      },
      { rootMargin: '-96px 0px -70% 0px', threshold: [0, 1] }
    );

    elements.forEach((element) => this.tocObserver?.observe(element));
  }

  private ensureHeadingId(element: HTMLElement, text: string, usedIds: Set<string>): string {
    const existingId = element.id?.trim();
    if (existingId) {
      usedIds.add(existingId);
      return existingId;
    }

    const base = this.slugifyHeading(text || 'section');
    let candidate = base;
    let suffix = 1;
    while (usedIds.has(candidate)) {
      suffix += 1;
      candidate = `${base}-${suffix}`;
    }
    usedIds.add(candidate);
    element.id = candidate;
    return candidate;
  }

  private slugifyHeading(value: string): string {
    return value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  private humanizeSlug(slug: string): string {
    const lastSegment = slug.split('/').filter(Boolean).pop() || 'Documentation';
    return lastSegment.replace(/[-_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
  }

  private disconnectObserver(): void {
    this.tocObserver?.disconnect();
    this.tocObserver = undefined;
  }
}
