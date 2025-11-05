import axios from 'axios';
import { useAuthStore } from '@/store/auth.store.ts';

export const client = () => {
  const authStore = useAuthStore();
  return axios.create({
    baseURL: 'http://localhost:3000/api/',
    timeout: 5000,
    headers: {
      Authorization: `Bearer ${authStore.getToken}`,
    }
  })
}

export const API_ROUTES = {
  profile: `profile`,
  categories: 'categories',
  bookmarks: 'bookmarks',
  auth: {
    login: `auth/login`,
    profile: 'auth/profile',
  }
};
