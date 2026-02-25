import { Component, computed, effect, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { contentFileResource } from '@analogjs/content/resources';
import { JsonPipe } from '@angular/common';
import { MarkdownComponent, injectContentFileLoader } from '@analogjs/content';
import { DocsProvider } from '../../../lib/docs/services/docs.provider';
import { Doc } from '../../../lib/docs';

@Component({
  selector: 'app-docs-optional-catchall-page',
  standalone: true,

  template: `
    <h2>Page template</h2>
    @let page = source.value();
    @if (page) {
      <analog-markdown class="prose" [content]="page.content"></analog-markdown>
    }
    
  `,
  imports: [MarkdownComponent],
})
export default class DocsOptionalCatchAllPageComponent {
  private readonly route = inject(ActivatedRoute);
  private paramMap = toSignal(this.route.paramMap, {
    initialValue: this.route.snapshot.paramMap,
  });

  private docsProvider = inject(DocsProvider)

  readonly slug = computed(() => this.paramMap().get('slug') ?? '');
  readonly source = this.docsProvider.getPage<Doc>(this.slug);
}
