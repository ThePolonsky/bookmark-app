import { defineStore } from 'pinia';
import { ref } from 'vue';
import type IProfile from '@/interfaces/profile.interface.ts';
import { API_ROUTES, client } from '@/api.ts';

export const useProfileStore = defineStore('profile', () => {
  const profile = ref<IProfile>();

  const fetchProfile = async () => {
    const { data } = await client().get<IProfile>(API_ROUTES.auth.profile);
    profile.value = data;
  };

  return { profile, fetchProfile };
});
