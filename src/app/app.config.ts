import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

/**
 * Application Configuration - Central configuration for Angular providers.
 * 
 * KEY CONCEPTS DEMONSTRATED:
 * - Standalone Application Bootstrap: No AppModule required
 * - Provider Functions: Modern replacement for NgModule providers array
 * - Tree-shakable Providers: Only included if actually used
 * 
 * This configuration is passed to bootstrapApplication() in main.ts,
 * setting up application-wide services and features.
 */
export const appConfig: ApplicationConfig = {
  providers: [
    // Global error handling for browser errors
    provideBrowserGlobalErrorListeners(),

    // Router provider - enables navigation and lazy loading
    provideRouter(routes),

    // HTTP Client provider - enables HttpClient injection throughout the app
    // Required for any HTTP requests (API calls, etc.)
    provideHttpClient()
  ]
};
