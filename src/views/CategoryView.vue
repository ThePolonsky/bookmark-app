<script setup lang="ts">
import { useCategoryStore } from '@/store/categories.store.ts';
import Header from '@/components/Header.vue';
import { onBeforeRouteUpdate, useRoute } from 'vue-router';
import { onBeforeMount, onMounted, ref, watch } from 'vue';
import type ICategory from '@/interfaces/category.interface.ts';
import BookmarkCard from '@/components/BookmarkCard.vue';
import NewBookmark from '@/components/NewBookmark.vue';
import { useBookmarksStore } from '@/store/bookmarks.store.ts';

const route = useRoute();
const categoriesStore = useCategoryStore();
const bookmarksStore = useBookmarksStore();
const category = ref<ICategory>();

const fetchBookmarks = async () => {
  if (category.value) {
    await bookmarksStore.fetchBookmarks(category.value.id);
  }
};

watch(category, async () => {
  await fetchBookmarks();
})

watch(
  () => categoriesStore.categories,
   () => {
    if (route.params.alias) {
      category.value = categoriesStore.getCategoryByAlias(route.params.alias);
    }
  },
);

onMounted( () => {
  if (route.params.alias) {
    category.value = categoriesStore.getCategoryByAlias(route.params.alias);
  }
});

onBeforeRouteUpdate((to) => {
  if (to.params.alias) {
    category.value = categoriesStore.getCategoryByAlias(to.params.alias);
  }
});
</script>

<template>
  <main class="main">
    <Header v-if="category" :category="category" />
    <div class="bookmarks-grid">
      <BookmarkCard
        v-for="bookmark in bookmarksStore.bookmarks"
        :key="bookmark.id"
        :bookmark="bookmark"
        :category="category"
      />
      <NewBookmark />
    </div>
  </main>
</template>

<style scoped>
.main {
  display: flex;
  flex-direction: column;
  gap: 68px;
  width: 100%;
}

.bookmarks-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 35px;
}
</style>
