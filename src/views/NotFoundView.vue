<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();
</script>

<template>
  <main class="main">
    <h1>404</h1>
    <button class="enter-btn" @click="router.push('/')">Main page</button>
  </main>
</template>

<style scoped>
.main {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100vh;
  width: 100vw;
  gap: 52px;
}

h1 {
  font-size: 128px;
  font-weight: 700;
}

.enter-btn {
  background: var(--color-fg);
  color: var(--color-bg);
  width: 158px;
  height: 50px;
  font-size: 18px;
  border-radius: 25px;
  border: none;
  cursor: pointer;
}

.enter-btn:hover {
  background: var(--color-hover);
}
</style>
