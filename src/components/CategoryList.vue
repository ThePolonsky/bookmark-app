<script setup lang="ts">
import { onMounted } from 'vue';
import { useCategoryStore } from '@/store/categories.store.ts';
import ButtonIcon from '@/components/ButtonIcon.vue';
import IconPlus from '@/icons/IconPlus.vue';
import { useAuthStore } from '@/store/auth.store.ts';
import { useRouter } from 'vue-router';

const categoryStore = useCategoryStore();
const authStore = useAuthStore();
const router = useRouter();

onMounted(() => {
  categoryStore.fetchCategories();
});

const logout = () => {
  authStore.clearToken();
  router.push({ name: 'auth' });
};
</script>

<template>
  <ul class="category-list">
    <li class="category" v-for="(category, i) in categoryStore.categories" :key="i">
      <RouterLink active-class="active" :to="`/category/${category.alias}`">
        {{ category.name }}
      </RouterLink>
    </li>
    <li>
      <ButtonIcon @click="categoryStore.createCategory">
        <IconPlus />
      </ButtonIcon>
    </li>
    <li>
      <a class="category" href="#" @click="logout">Logout</a>
    </li>
  </ul>
</template>

<style scoped>
.category-list {
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 34px;
  align-items: start;
}

.category-list li {
  list-style: none;
}

.category {
  background: none;
  cursor: pointer;
  color: var(--color-fg);
  transition: all 0.1s ease-in-out;
}

.category a {
  color: var(--color-fg);
  text-decoration: none;
}

.category:hover,
.category a.active {
  font-weight: 700;
  font-size: 22px;
}

.category:active {
  font-weight: 700;
  font-size: 20px;
}
</style>
