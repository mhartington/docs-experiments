import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { injectContent, MarkdownComponent } from '@analogjs/content';
import { AsyncPipe } from '@angular/common';

@Component({
  selector: 'app-docs-optional-catchall-page',
  standalone: true,
  imports: [RouterLink],
  template: `
   
  `,
})
export default class DocsIndexPageComponent {}
