import type { RouteRecordRaw } from 'vue-router';

const SpAuthScreen   = () => import('../auth/SpAuthScreen.vue');
const SpUserDetail   = () => import('../auth/SpUserDetail.vue');
const SpAuthCallback = () => import('../auth/SpAuthCallback.vue');

export const sharedRoutes: RouteRecordRaw[] = [
  {
    path: '/login',
    name: 'sp-login',
    component: SpAuthScreen,
    meta: { requiresAuth: false },
  },
  {
    path: '/profile',
    name: 'sp-profile',
    component: SpUserDetail,
    meta: { requiresAuth: true },
  },
  {
    // Backend redirects here with ?token=<jwt>&user=<encoded-json>
    path: '/auth/callback',
    name: 'sp-auth-callback',
    component: SpAuthCallback,
    meta: { requiresAuth: false },
  },
];
