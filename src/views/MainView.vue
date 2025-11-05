<script setup lang="ts">
import ProfileAvatar from '@/components/ProfileAvatar.vue';
import CategoryList from '@/components/CategoryList.vue';
</script>

<template>
  <div class="app">
    <nav class="nav">
      <ProfileAvatar />
      <CategoryList />
    </nav>
    <RouterView />
  </div>
</template>

<style scoped>
.app {
  display: flex;
  min-height: calc(100vh - 140px);
  max-width: 1450px;
  margin: 140px auto 0 auto;
}

.nav {
  min-width: 400px;
  display: flex;
  flex-direction: column;
  gap: 40px;
  align-items: start;
  padding: 40px;
}
</style>
