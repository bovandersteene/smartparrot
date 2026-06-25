import type { App, Plugin } from 'vue';
import type { Router } from 'vue-router';
import { createAuthApi } from '@smartparrot/polysplit-data-access';
import { getToken } from '@smartparrot/polysplit-data-access';
import { sharedRoutes } from './router/routes.js';

export interface SmartParrotConfig {
  /** App name displayed on the login screen */
  title: string;
  /** URL to the logo image */
  logo?: string;
  /** Base URL of the backend API */
  apiUrl: string;
  /** Where to navigate after successful login (default: '/') */
  loginRedirect?: string;
}

/**
 * Vue plugin that wires up shared auth routes, navigation guards, and the API client.
 *
 * Usage in main.ts:
 *   app.use(router)
 *   app.use(createSmartParrot({ title: 'PolySplit', logo, apiUrl: import.meta.env.VITE_API_URL }), router)
 */
export function createSmartParrot(config: SmartParrotConfig): Plugin {
  return {
    install(app: App, router: Router) {
      app.provide('smartparrot:config', config);

      createAuthApi(config.apiUrl);

      for (const route of sharedRoutes) {
        router.addRoute(route);
      }

      router.beforeEach((to) => {
        const token = getToken();
        if (to.meta['requiresAuth'] && !token) {
          return { name: 'sp-login' };
        }
        if (to.name === 'sp-login' && token) {
          return { path: config.loginRedirect ?? '/' };
        }
      });
    },
  };
}
