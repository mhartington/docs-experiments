import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import {
  provideClientHydration,
  withEventReplay,
} from '@angular/platform-browser';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import { withDocumentationSource } from '../lib/docs/services/docs.provider';
import { DocsAttributes } from './post-attributes';
import { withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { provideContent } from '@analogjs/content';
import {
  withRemarkPlugin,
  withRemarkRenderer,
} from '../lib/docs/services/remark-renderer.provider';
import remarkGfm from 'remark-gfm';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(withComponentInputBinding(),
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled',
      })),
    provideHttpClient(
      withFetch(),
      withInterceptors([requestContextInterceptor]),
    ),
    provideClientHydration(withEventReplay()),
    provideContent(
      withRemarkRenderer(),
      withRemarkPlugin(remarkGfm),
      withDocumentationSource<DocsAttributes>({
        dir: 'src/content/docs',
        baseUrl: '/docs',
      }),
    ),
  ],
};
