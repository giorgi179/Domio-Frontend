import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';
import { PUBLIC_SITE_URL } from './services/seo';

const serverConfig: ApplicationConfig = {
  providers: [
    provideServerRendering(withRoutes(serverRoutes)),
    { provide: PUBLIC_SITE_URL, useValue: process.env['SITE_URL'] ?? process.env['RENDER_EXTERNAL_URL'] ?? null }
  ]
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
