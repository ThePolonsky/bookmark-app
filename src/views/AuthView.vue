<script setup lang="ts">
import { useRouter } from 'vue-router';
import { ref, watch } from 'vue';
import InputString from '@/components/InputString.vue';
import { useAuthStore } from '@/store/auth.store.ts';

const router = useRouter();

const form = ref<{email?: string; password?: string}>({});
const authStore = useAuthStore();

watch(
  () => authStore.getToken,
  () => {
    if (authStore.getToken) {
      router.push('/');
    }
  }
);

const onSubmit = (e: Event) => {
  e.preventDefault();
  if (!form.value.email || !form.value.password) {
    return;
  }
  authStore.login(form.value.email, form.value.password);
  form.value = {};
};
</script>

<template>
  <main class="main">
    <div class="logo">Bookmarks</div>
    <form class="form" @submit="onSubmit">
      <InputString v-model="form.email" placeholder="Email" is-focused/>
      <InputString v-model="form.password" placeholder="Password" type="password" />
      <button class="enter-btn">Enter</button>
    </form>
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

.logo {
  font-size: 52px;
  font-weight: 700;
}

.form {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
  width: 100%;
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
