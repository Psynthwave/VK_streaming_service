import axios from 'axios';
import { useAuthStore } from '@/stores/auth';

const api = axios.create({
  baseURL: 'https://cinemaguide.skillbox.cc/',
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const authStore = useAuthStore();
      authStore.logoutUser();
      throw new Error('Требуется авторизация');
    }
    return Promise.reject(error);
  }
);

export default api;