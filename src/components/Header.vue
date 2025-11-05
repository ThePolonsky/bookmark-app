<script setup lang="ts">
import ButtonIcon from '@/components/ButtonIcon.vue';
import IconTrashBin1 from '@/icons/IconTrashBin1.vue';
import IconPen from '@/icons/IconPen.vue';
import type ICategory from '@/interfaces/category.interface.ts';
import { ref } from 'vue';
import IconCheck from '@/icons/IconCheck.vue';
import { useCategoryStore } from '@/store/categories.store.ts';
import { useBookmarksStore } from '@/store/bookmarks.store.ts';

const { category } = defineProps<{
  category: ICategory;
}>();

const categoryStore = useCategoryStore();
const bookmarkStore = useBookmarksStore();

const isEdit = ref<boolean>(false);
const categoryNameInput = ref<string>(category.name);

const updateCategoryName = async () => {
  try {
    await categoryStore.updateCategory(category.id, categoryNameInput.value);
    isEdit.value = false;
  } catch (error) {
    console.error(error);
  }
};
</script>

<template>
  <header class="header">
    <div class="header-top">
      <h1 v-if="!isEdit" class="category-name">
        {{ category?.name }}
      </h1>
      <div v-if="isEdit" class="category-name--edit">
        <input
          v-if="isEdit"
          class="category-name--input"
          type="text"
          v-model="categoryNameInput"
          v-focus
        />
        <ButtonIcon @click="updateCategoryName">
          <IconCheck :size="14" />
        </ButtonIcon>
      </div>
      <div class="action-buttons">
        <ButtonIcon @click="categoryStore.deleteCategory(category.id)">
          <IconTrashBin1 :size="14" />
        </ButtonIcon>
        <ButtonIcon @click="() => (isEdit = !isEdit)">
          <IconPen :size="14" />
        </ButtonIcon>
      </div>
    </div>
    <div class="header-bottom">
      <button
        @click="bookmarkStore.switchSortMode(category.id)"
        class="sort-btn"
        :class="{ 'sort-btn--active': bookmarkStore.sortMode === 'date' }"
      >
        By date
      </button>
      <button
        @click="bookmarkStore.switchSortMode(category.id)"
        class="sort-btn"
        :class="{ 'sort-btn--active': bookmarkStore.sortMode === 'title' }"
      >
        A - Z
      </button>
    </div>
  </header>
</template>

<style scoped>
.header {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

.header-top {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
}

.category-name {
  font-size: 24px;
  font-weight: 500;
}

.category-name--edit {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.category-name--input {
  border: none;
  border-bottom: 1px solid var(--color-fg);
  outline: none;
  font-size: 24px;
  font-weight: 500;
}

.action-buttons {
  display: flex;
  flex-direction: row;
  align-items: center;
  gap: 10px;
}

.header-bottom {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: left;
  gap: 4px;
}

.sort-btn {
  background: none;
  border: none;
  outline: none;
  font-size: 12px;
  color: var(--color-inactive);
  cursor: pointer;
  transition: all 0.1s ease-in-out;
}

.sort-btn:hover {
  color: var(--color-fg);
  scale: 1.05;
}

.sort-btn:active {
  scale: 1;
}

.sort-btn--active {
  color: var(--color-fg);
  font-weight: 700;
  text-decoration: underline;
}
</style>
