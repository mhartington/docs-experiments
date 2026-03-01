import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Doc,
  DocsPage,
  DocsProvider,
  DocsTitle,
  DocsDescription,
} from '../../../lib/docs';
import { MarkdownComponent } from '@analogjs/content';

@Component({
  selector: 'app-docs-optional-catchall-page',
  standalone: true,

  template: `
   @let page = source.value();
   @if (page) {
      
      <ng-docs-page [page]="page" [toc]="page.toc ?? []">
      <ng-docs-title [title]="page.attributes.title" />
      <ng-docs-description [description]="page.attributes.description ?? ''" />
      <analog-markdown class="prose-docs max-w-none" [content]="page.content" />
      </ng-docs-page>
    }
  `,
  imports: [DocsPage, DocsTitle, DocsDescription, MarkdownComponent],
})
export default class DocsOptionalCatchAllPageComponent {
  private docsProvider = inject(DocsProvider);
  private readonly route = inject(ActivatedRoute);

  private paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });
  
  readonly slug = computed(() => this.paramMap()?.get('slug') ?? '');

  readonly source = this.docsProvider.getPage<Doc>(this.slug)
  
}
