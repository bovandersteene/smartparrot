<script setup lang="ts">
import { onMounted, inject } from 'vue';
import { useRouter } from 'vue-router';
import { setToken, setUser } from '@smartparrot/polysplit-data-access';
import type { SmartParrotConfig } from '../plugin.js';

const router = useRouter();
const config = inject<SmartParrotConfig>('smartparrot:config')!;

onMounted(() => {
  const params = new URLSearchParams(window.location.search);
  const token  = params.get('token');
  const user   = params.get('user');

  if (token) setToken(token);
  if (user)  setUser(JSON.parse(decodeURIComponent(user)));

  // Remove sensitive data from the URL before navigating
  window.history.replaceState({}, '', '/auth/callback');
  router.replace(config.loginRedirect ?? '/');
});
</script>

<template>
  <div class="min-h-screen grid place-items-center bg-base-200">
    <span class="loading loading-spinner loading-lg text-primary" />
  </div>
</template>
