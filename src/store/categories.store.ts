import { defineStore } from 'pinia';
import { ref } from 'vue';
import { API_ROUTES, client } from '@/api.ts';
import type ICategory from '@/interfaces/category.interface.ts';
import { v4 as uuidv4 } from 'uuid';
import { useRouter } from 'vue-router';

export const useCategoryStore = defineStore('categories', () => {
  const categories = ref<ICategory[]>([]);
  const router = useRouter();

  const fetchCategories = async () => {
    const { data } = await client().get<ICategory[]>(API_ROUTES.categories);
    categories.value = data;
  };

  const createCategory = async () => {
    const { data, status } = await client().post<ICategory>(API_ROUTES.categories, {
      name: 'New Category',
      alias: uuidv4(),
    });
    if (status === 200) {
      categories.value.push(data);
      await router.push('/category/' + data.alias);
    }
  };

  const updateCategory = async (id: number, name: string) => {
    const alias = categories.value.find((c) => c.id === id)?.alias;
    const { data, status } = await client().put<ICategory>(API_ROUTES.categories + '/' + id, {
      name: name,
      alias: alias,
    });
    if (status === 200) {
      await fetchCategories();
    }
  };

  const deleteCategory = async (id: number) => {
    const { status } = await client().delete<ICategory>(API_ROUTES.categories + '/' + id);
    if (status === 204) {
      await fetchCategories();
      await router.push('/');
    }
  }

  const getCategoryByAlias = (alias: string | string[]): ICategory | undefined => {
    if (typeof alias == 'string') {
      return categories.value.find((item) => item.alias == alias);
    }
    return;
  };

  return { categories, fetchCategories, createCategory, updateCategory, deleteCategory, getCategoryByAlias };
});
