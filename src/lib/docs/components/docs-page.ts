import { Component, input, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { DocsProvider } from '../services/docs.provider';
import { Doc, NavItem } from '../models';

/**
 * Component for rendering a single documentation page
 * Displays doc content, metadata, and navigation
 */
@Component({
  selector: 'ng-docs-page',
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (docSignal()) {
      <article class="docs-article">
        <!-- Breadcrumbs -->
        @if (breadcrumbs().length > 0) {
          <nav class="docs-breadcrumbs" aria-label="Breadcrumb">
            <!-- <ol>
              @for (crumb of breadcrumbs(); track crumb.href; let last = $last) {
                <li>
                  @if (!last) {
                    <a [href]="crumb.href">{{ crumb.title }}</a>
                  }
                  @if (last) {
                    <span>{{ crumb.title }}</span>
                  }
                </li>
              }
            </ol> -->
          </nav>
        }

        <!-- Document Header -->
        <header class="docs-header">
          <h1 class="docs-title">{{ docSignal()!.title }}</h1>
          @if (docSignal()!.description) {
            <p class="docs-description">{{ docSignal()!.description }}</p>
          }
        </header>

        <!-- Document Content -->
        <div class="docs-content" [innerHTML]="docSignal()!.content"></div>

        <!-- Table of Contents -->
        @if (headings().length > 0) {
          <aside class="docs-toc">
            <div class="docs-toc-title">On this page</div>
            <ul class="docs-toc-list">
              @for (heading of headings(); track heading.id) {
                <li>
                  <a [href]="'#' + heading.id" class="docs-toc-link" [style.padding-left.rem]="(heading.level - 2) * 0.75">
                    {{ heading.text }}
                  </a>
                </li>
              }
            </ul>
          </aside>
        }
      </article>
    }
  `,
  styles: `
    :host {
      display: block;
    }

    .docs-article {
      position: relative;
      display: grid;
      grid-template-columns: 1fr 200px;
      gap: 2rem;
    }

    .docs-breadcrumbs {
      grid-column: 1 / -1;
      margin-bottom: 1rem;
    }

    .docs-breadcrumbs ol {
      display: flex;
      gap: 0.5rem;
      list-style: none;
      padding: 0;
      margin: 0;
      font-size: 0.875rem;
    }

    .docs-breadcrumbs li {
      display: flex;
      align-items: center;
    }

    .docs-breadcrumbs li:not(:last-child)::after {
      content: '/';
      margin: 0 0.5rem;
      color: var(--text-secondary, #6b7280);
    }

    .docs-breadcrumbs a {
      color: var(--primary-color, #3b82f6);
      text-decoration: none;
    }

    .docs-breadcrumbs a:hover {
      text-decoration: underline;
    }

    .docs-header {
      grid-column: 1;
      margin-bottom: 2rem;
      border-bottom: 1px solid var(--border-color, #e5e7eb);
      padding-bottom: 2rem;
    }

    .docs-title {
      margin: 0 0 0.5rem 0;
      font-size: 2rem;
      font-weight: 700;
      color: var(--text-color, #1f2937);
    }

    .docs-description {
      margin: 0;
      color: var(--text-secondary, #6b7280);
      font-size: 1.125rem;
    }

    .docs-content {
      grid-column: 1;
      font-size: 1rem;
      line-height: 1.75;
      color: var(--text-color, #1f2937);
    }

    .docs-content :deep(h2) {
      margin-top: 2rem;
      margin-bottom: 1rem;
      font-size: 1.5rem;
      font-weight: 600;
    }

    .docs-content :deep(h3) {
      margin-top: 1.5rem;
      margin-bottom: 0.75rem;
      font-size: 1.25rem;
      font-weight: 600;
    }

    .docs-content :deep(p) {
      margin: 1rem 0;
    }

    .docs-content :deep(ul),
    .docs-content :deep(ol) {
      margin: 1rem 0;
      padding-left: 2rem;
    }

    .docs-content :deep(li) {
      margin: 0.5rem 0;
    }

    .docs-content :deep(code) {
      background: var(--code-bg, #f3f4f6);
      padding: 0.2em 0.4em;
      border-radius: 0.25rem;
      font-family: 'Monaco', 'Menlo', monospace;
      font-size: 0.875em;
    }

    .docs-content :deep(pre) {
      background: var(--code-bg, #1f2937);
      color: var(--code-fg, #f3f4f6);
      padding: 1rem;
      border-radius: 0.5rem;
      overflow-x: auto;
      margin: 1rem 0;
    }

    .docs-toc {
      grid-column: 2;
      grid-row: 2 / 4;
      position: sticky;
      top: 2rem;
      height: fit-content;
      font-size: 0.875rem;
    }

    .docs-toc-title {
      font-weight: 600;
      margin-bottom: 1rem;
      color: var(--text-color, #1f2937);
    }

    .docs-toc-list {
      list-style: none;
      padding: 0;
      margin: 0;
      border-left: 1px solid var(--border-color, #e5e7eb);
    }

    .docs-toc-link {
      display: block;
      padding: 0.5rem 0 0.5rem 1rem;
      color: var(--text-secondary, #6b7280);
      text-decoration: none;
      border-left: 2px solid transparent;
      transition: all 0.2s;
    }

    .docs-toc-link:hover {
      color: var(--primary-color, #3b82f6);
    }

    .docs-toc-link.active {
      color: var(--primary-color, #3b82f6);
      border-left-color: var(--primary-color, #3b82f6);
    }

    @media (max-width: 1024px) {
      .docs-article {
        grid-template-columns: 1fr;
      }

      .docs-toc {
        grid-column: 1;
        display: none;
      }
    }
  `,
})
export class DocsPageLayout {
  private docsProvider = inject(DocsProvider);
  private route = inject(ActivatedRoute);

  doc = input<Doc | undefined>(undefined);
  docSignal = signal<Doc | undefined>(undefined);
  breadcrumbs = signal<NavItem[]>([]);
  headings = signal<Array<{ id: string; text: string; level: number }>>([]);

  constructor() {
    // const docInput = this.doc();
    // if (docInput) {
    //   // Use provided doc
    //   this.docSignal.set(docInput);
    //   const slug = docInput.slug;
    //   // this.breadcrumbs.set(this.docsProvider.getBreadcrumbs(slug));
    //   this.extractHeadings(docInput);
    // } else {
    //   // Try to get from route params
    //   const slug = this.route.snapshot.paramMap.get('slug') || '';
    //   if (slug) {
    //     const doc = this.docsProvider.getDoc(slug);
    //     if (doc) {
    //       this.docSignal.set(doc);
    //       // this.breadcrumbs.set(this.docsProvider.getBreadcrumbs(slug));
    //       this.extractHeadings(doc);
    //     }
    //   }
    // }
  }

  /**
   * Extract headings from markdown content for TOC
   */
  private extractHeadings(doc: Doc): void {
    if (!doc.content) return;

    // Parse headings from HTML content
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = doc.content;

    const headingElements = tempDiv.querySelectorAll('h2, h3, h4, h5, h6');
    const headingsArray = Array.from(headingElements).map((el) => {
      const level = parseInt(el.tagName[1], 10);
      const id = el.id || this.generateId(el.textContent || '');
      return {
        id,
        text: el.textContent || '',
        level,
      };
    });
    this.headings.set(headingsArray);
  }

  /**
   * Generate URL-friendly ID from text
   */
  private generateId(text: string): string {
    return text
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }
}
