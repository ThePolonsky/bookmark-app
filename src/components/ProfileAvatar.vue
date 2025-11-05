<script setup lang="ts">

import { useProfileStore } from '@/store/profile.store.ts';
import { onMounted } from 'vue';
import IconUser from '@/icons/IconUser.vue';

const profileStore = useProfileStore();

onMounted(() => {
  profileStore.fetchProfile();
});
</script>

<template>
  <div class="profile-container" v-if="profileStore.profile">
    <div class="avatar">
      <IconUser :size="32"/>
    </div>
    <div>{{ profileStore.profile?.name }}</div>
  </div>
</template>

<style scoped>
.profile-container {
  font-size: 18px;
  font-weight: bold;
  display: flex;
  flex-direction: row;
  gap: 12px;
  align-items: center;
  cursor: pointer;
}
.avatar {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 4px;
  border: solid 2px var(--color-fg);
  border-radius: 6px;
}
</style>
