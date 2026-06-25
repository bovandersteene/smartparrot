<script setup lang="ts">
import { computed } from 'vue';
import { useRouter } from 'vue-router';
import { getUser, clearSession } from '@smartparrot/polysplit-data-access';

interface OAuthUser {
  name: string;
  email: string;
  picture?: string;
}

const router = useRouter();
const user   = computed(() => getUser<OAuthUser>());

const logout = () => {
  clearSession();
  router.push({ name: 'sp-login' });
};
</script>

<template>
  <div v-if="user" class="card bg-base-100 shadow-md w-full max-w-sm">
    <div class="card-body gap-4">

      <div class="flex items-center gap-4">
        <div class="avatar">
          <div class="w-14 rounded-full ring ring-primary ring-offset-base-100 ring-offset-2">
            <img v-if="user.picture" :src="user.picture" :alt="user.name" />
          </div>
        </div>
        <div v-if="!user.picture" class="avatar placeholder">
          <div class="bg-primary text-primary-content rounded-full w-14">
            <span class="text-xl">{{ user.name?.charAt(0) }}</span>
          </div>
        </div>

        <div class="flex-1 min-w-0">
          <p class="font-semibold text-base-content truncate">{{ user.name }}</p>
          <p class="text-sm text-base-content/50 truncate">{{ user.email }}</p>
        </div>
      </div>

      <div class="card-actions justify-end">
        <button class="btn btn-outline btn-error btn-sm" @click="logout">
          Sign out
        </button>
      </div>

    </div>
  </div>

  <div v-else class="text-base-content/40 text-sm">No user session found.</div>
</template>
