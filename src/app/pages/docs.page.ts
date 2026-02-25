import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { DocsLayout, DocsProvider, NavItem } from '../../lib/docs/';
import { JsonPipe } from '@angular/common';
@Component({
  selector: 'app-docs-index-page',
  standalone: true,
  imports: [RouterOutlet, RouterLink, DocsLayout, JsonPipe],
  template: `
  <ng-docs-layout [navItems]="navItems">
    <router-outlet />
  </ng-docs-layout>
  `,
})
export default class DocsIndexPageComponent {
  private docsProvider = inject(DocsProvider);
  navItems = this.docsProvider.pageTree;

}
