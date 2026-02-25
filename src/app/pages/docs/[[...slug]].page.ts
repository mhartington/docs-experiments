import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { ContentRenderer, MarkdownComponent } from '@analogjs/content';
import {
  Doc,
  // DocsBody,
  // DocsDescription,
  DocsPage,
  DocsProvider,
  // DocsTitle,
  // DocsToc,
} from '../../../lib/docs';
import { contentFileResource } from '@analogjs/content/resources';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-docs-optional-catchall-page',
  standalone: true,

  template: `
  <pre>{{ slug() }}</pre>
   @let page = source.value();

   @if (page) {
      <ng-docs-page [page]="page" [slug]="slug()">
        <!-- <ng-docs-toc [toc]="toc()" /> -->
        <!-- <ng-docs-title>{{ page.attributes.title }}</ng-docs-title> -->
        <!-- @if (page.attributes.description) {
          <ng-docs-description>{{ page.attributes.description }}</ng-docs-description>
        } -->

        <!-- <ng-docs-body> -->
         <!-- <analog-markdown class="prose-docs max-w-none" [content]="page.content"></analog-markdown> -->
        <!-- </ng-docs-body> -->
      </ng-docs-page>
    }
  `,
  imports: [
    DocsPage,
    // DocsTitle,
    // DocsDescription,
    // DocsBody,
    MarkdownComponent,
    // DocsToc,
    JsonPipe,
  ],
})
export default class DocsOptionalCatchAllPageComponent {
  private docsProvider = inject(DocsProvider);
  private readonly route = inject(ActivatedRoute);
  readonly renderer = inject(ContentRenderer);
  private paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  readonly slug = computed(() => this.paramMap()?.get('slug') ?? '');
  readonly source = this.docsProvider.getPage<Doc>(this.slug);
  readonly toc = computed(() => {
    const post = this.source.value();
    return post && this.renderer.getContentHeadings();
  });
  // protected humanizeSlug(slug: string): string {
  //   const lastSegment = slug.split('/').filter(Boolean).pop() || 'Documentation';
  //   return lastSegment.replace(/[-_]+/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase());
  // }
}
