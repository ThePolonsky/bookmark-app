<script setup lang="ts">
import ButtonIcon from '@/components/ButtonIcon.vue';
import IconTrashBin1 from '@/icons/IconTrashBin1.vue';
import IconLink from '@/icons/IconLink.vue';
import type IBookmark from '@/interfaces/bookmark.interface.ts';
import { useBookmarksStore } from '@/store/bookmarks.store.ts';
import { ref } from 'vue';
import PopupConfirm from '@/components/PopupConfirm.vue';
import { useCategoryStore } from '@/store/categories.store.ts';
import type ICategory from '@/interfaces/category.interface.ts';

const { bookmark, category } = defineProps<{ bookmark: IBookmark; category: ICategory }>();
const bookmarkStore = useBookmarksStore();

const isOpened = ref<boolean>(false);

const openLink = () => {
  window.open(bookmark.url, '_blank');
};

const deleteBookmark = () => {
  isOpened.value = false;
  bookmarkStore.deleteBookmark(bookmark.id, category.id);
};
</script>

<template>
  <div class="card">
    <div class="preview-image" :style="{ backgroundImage: `url(${bookmark.image}` }"></div>
    <div class="title">
      {{ bookmark.title }}
    </div>
    <div class="actions">
      <ButtonIcon @click="isOpened = true" class="action-btn" :size="48">
        <IconTrashBin1 :size="24" />
      </ButtonIcon>
      <ButtonIcon @click="openLink" class="action-btn" :size="48">
        <IconLink :size="24" />
      </ButtonIcon>
    </div>
    <PopupConfirm
      :is-opened="isOpened"
      text="Do you really want to delete this bookmark?"
      @cancel="isOpened = false"
      @ok="deleteBookmark"
    />
  </div>
</template>

<style scoped>
.card {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  padding: 20px;
  background: var(--color-fg);
  border-radius: 30px;
  width: 314px;
}

.preview-image {
  width: 274px;
  height: 162px;
  background-repeat: no-repeat;
  background-position: center;
  background-size: cover;
  background: var(--color-bg);
  border-radius: 20px;
}

.title {
  color: var(--color-bg);
  width: 100%;
  height: 38px;
  font-size: 16px;
  font-weight: 500;
}

.actions {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  width: 100%;
}

.action-btn {
  border: 3px solid var(--color-bg);
}
</style>
