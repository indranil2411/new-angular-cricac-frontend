import {
  provideHttpClient,
  withFetch,
  withInterceptors,
} from '@angular/common/http';
import {
  ApplicationConfig,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideFileRouter, requestContextInterceptor } from '@analogjs/router';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { encryptInterceptor } from './core/interceptors/encrypt.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideFileRouter(),
    provideHttpClient(
      withFetch(),
      withInterceptors([
        requestContextInterceptor,
        authInterceptor,
        encryptInterceptor,
        errorInterceptor
      ])
    ),
    provideClientHydration(withEventReplay()),
  ],
};
