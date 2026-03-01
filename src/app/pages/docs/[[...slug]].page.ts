import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import {
  Doc,
  DocsPage,
  DocsProvider,
} from '../../../lib/docs';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-docs-optional-catchall-page',
  standalone: true,

  template: `
  <pre>{{ source.value() | json }}</pre>
   @let page = source.value();
   @if (page) {
      <ng-docs-page [page]="page" [slug]="slug()" [toc]="page.toc ?? []"></ng-docs-page>
    }
  `,
  imports: [DocsPage, JsonPipe],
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
