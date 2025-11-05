import { createRouter, createWebHistory } from 'vue-router';
import { useAuthStore } from '@/store/auth.store.ts';

export const router = createRouter({
  routes: [
    {
      path: '/:pathMatch(.*)*',
      component: () => import('./views/NotFoundView.vue'),
    },
    {
      path: '/auth',
      name: 'auth',
      component: () => import('./views/AuthView.vue'),
    },
    {
      path: '/',
      component: () => import('./views/MainView.vue'),
      children: [
        {
          path: '',
          component: () => import('./views/IndexView.vue'),
        },
        {
          path: 'category/:alias',
          component: () => import('./views/CategoryView.vue'),
        },
      ],
    },
  ],
  history: createWebHistory(),
});

router.beforeEach((to) => {
  const authStore = useAuthStore();
  if (!authStore.getToken && to.name !== 'auth') {
    return { name: 'auth' };
  }
})
