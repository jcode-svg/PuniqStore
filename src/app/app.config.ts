import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter, withInMemoryScrolling } from '@angular/router';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    // Router with in-memory scrolling enabled for anchor and position restoration
    provideRouter(
      routes,
      withInMemoryScrolling({
        anchorScrolling: 'enabled',
        scrollPositionRestoration: 'enabled'
      })
    ),
    // HttpClient for API calls with a simple logging interceptor example
    provideHttpClient(
      withInterceptors([
        (req, next) => {
          // basic request logging; replace with real auth headers etc.
          console.debug('[HTTP] ', req.method, req.url);
          return next(req);
        }
      ])
    )
  ]
};
