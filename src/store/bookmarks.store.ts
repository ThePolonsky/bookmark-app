import { defineStore } from 'pinia';
import { ref } from 'vue';
import type IBookmark from '@/interfaces/bookmark.interface.ts';
import { API_ROUTES, client } from '@/api.ts';

export const useBookmarksStore = defineStore('bookmarks', () => {
  const bookmarks = ref<IBookmark[]>();
  const sortMode = ref<'date' | 'title'>('date');

  const switchSortMode = async (category_id: number) => {
    if (sortMode.value === 'date') {
      sortMode.value = 'title';

    } else {
      sortMode.value = 'date';
    }
    await fetchBookmarks(category_id);
  }

  const fetchBookmarks = async (category_id: number) => {
    const { data } = await client().get<IBookmark[]>(
      API_ROUTES.categories + '/' + category_id + '/bookmarks',
      {
        params: {
          sort: sortMode.value,
        },
      },
    );
    bookmarks.value = data;
  };

  const deleteBookmark = async (id: number, category_id: number) => {
    const { status } = await client().delete(API_ROUTES.bookmarks + '/' + id);
    if (status == 204) {
      await fetchBookmarks(category_id);
    }
  }

  return { bookmarks, sortMode, switchSortMode, fetchBookmarks, deleteBookmark };
});
