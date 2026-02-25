import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { DocsTreeRoot, NavItem } from '../models';
/**
 * Main layout component for documentation sites
 * Provides sidebar navigation, breadcrumbs, and content area
 * Similar to Fumadocs UI layout
 */
@Component({
  selector: 'ng-docs-layout',
  imports: [CommonModule, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <!-- Sidebar Navigation -->
    <aside class="docs-sidebar">
      <div class="docs-nav-container">
        <nav class="docs-nav" [attr.aria-label]="'Documentation Navigation'">
          <ng-container *ngTemplateOutlet="navList; context: { $implicit: navItems()?.children ?? []}"></ng-container>
        </nav>
      </div>
    </aside>

    <!-- Main Content -->
    <main class="docs-main">
      <ng-content/>
    </main>

    <ng-template #navList let-items>
      @for (item of items; track item.slug) {
        <div class="docs-nav-item">
          @if (item.type === 'page') {
            <a
              [routerLink]="item.url || item.slug"
              routerLinkActive="active"
              [routerLinkActiveOptions]="{ exact: true }"
              class="docs-nav-link"
            >
              {{ item.name }} {{item.type}}
            </a>
          } @else {
            <div class="docs-folder-row">
              @if (item.index) {
                <a
                  [routerLink]="item.index.url || item.index.slug"
                  routerLinkActive="active"
                  #folderIndexRla="routerLinkActive"
                  [routerLinkActiveOptions]="{ exact: true }"
                  class="docs-nav-link docs-folder-link"
                  (click)="onFolderIndexClick($event, item.slug, folderIndexRla.isActive)"
                >
                  {{ item.index.name }} {{item.type}}
                </a>
              } 
              @else {
                <button
                  type="button"
                  class="docs-nav-link docs-folder-link docs-folder-button"
                  (click)="toggleFolder(item.slug)"
                >
                  {{ item.name }} {{item.type}}
                </button>
              }

              <span
                class="docs-folder-chevron"
                [class.expanded]="isExpanded(item.slug)"
                [attr.aria-hidden]="true"
              >▸</span>
            </div>

            @if (item.children && item.children.length > 0 && isExpanded(item.slug)) {
              <div class="docs-nav-children">
                <ng-container *ngTemplateOutlet="navList; context: { $implicit: item.children }"></ng-container>
              </div>
            }
          }
        </div>
      }
    </ng-template>
  `,
  styles: `
    :host {
      display: grid;
      grid-template-columns: 250px 1fr;
      gap: 2rem;
      min-height: 100vh;
      padding: 2rem;
    }

    .docs-sidebar {
      position: sticky;
      top: 2rem;
      height: fit-content;
      border-right: 1px solid var(--border-color, #e5e7eb);
      padding-right: 1.5rem;
    }

    .docs-nav-container {
      max-height: calc(100vh - 4rem);
      overflow-y: auto;
    }

    .docs-nav {
      list-style: none;
      padding: 0;
      margin: 0;
    }

    .docs-nav-item {
      margin-bottom: 0.5rem;
    }

    .docs-nav-link {
      display: block;
      padding: 0.5rem 0;
      color: var(--text-color, #1f2937);
      text-decoration: none;
      font-size: 0.875rem;
      transition: color 0.2s;
    }

    .docs-nav-link:hover {
      color: var(--primary-color, #3b82f6);
    }

    .docs-nav-link.active {
      font-weight: 600;
      color: var(--primary-color, #3b82f6);
    }

    .docs-folder-row {
      display: flex;
      align-items: center;
      gap: 0.25rem;
      border-radius: 0.25rem;
      padding: 0 0.25rem;
    }

    .docs-folder-row:hover {
      background: var(--hover-bg, #f9fafb);
    }

    .docs-folder-chevron {
      color: var(--text-secondary, #6b7280);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 1.25rem;
      height: 1.25rem;
      margin-left: auto;
      line-height: 1;
      transition: transform 0.2s ease;
    }

    .docs-folder-chevron.expanded {
      transform: rotate(90deg);
    }

    .docs-folder-link {
      padding: 0.25rem 0;
      flex: 1;
    }

    .docs-folder-button {
      border: 0;
      background: transparent;
      text-align: left;
      cursor: pointer;
    }

    .docs-nav-children {
      padding-left: 1rem;
      margin: 0.25rem 0 0 0;
      border-left: 1px solid var(--border-color, #e5e7eb);
    }

    .docs-main {
      flex: 1;
      min-width: 0;
    }

    @media (max-width: 768px) {
      :host {
        grid-template-columns: 1fr;
        gap: 1.5rem;
      }

      .docs-sidebar {
        position: relative;
        top: 0;
        border-right: none;
        border-bottom: 1px solid var(--border-color, #e5e7eb);
        padding-right: 0;
        padding-bottom: 1.5rem;
      }
    }
  `,
})
export class DocsLayout {
  navItems = input<DocsTreeRoot>();
  private collapsedFolders = new Set<string>();

  isExpanded(slug: string): boolean {
    return !this.collapsedFolders.has(slug);
  }

  toggleFolder(slug: string): void {
    if (this.collapsedFolders.has(slug)) {
      this.collapsedFolders.delete(slug);
      return;
    }
    this.collapsedFolders.add(slug);
  }

  onFolderIndexClick(event: MouseEvent, slug: string, isActive: boolean): void {
    // Prevent row click handler; keep default navigation for inactive links.
    event.stopPropagation();
    if (isActive) {
      this.toggleFolder(slug);
    }
  }
}
