import { defineStore } from 'pinia';
import { ref } from 'vue';
import { login } from '@/api/user/login';
import { logout } from '@/api/user/logout';
import { register } from '@/api/user/register';
import { getProfile } from '@/api/user/profile';
import { addToFavorites } from '@/api/movies/addToFavorites';
import { removeFromFavorites } from '@/api/movies/removeFromFavorites';
import type { SuccessfulResult, User } from '@/types';

export const useAuthStore = defineStore('auth', () => {
  const isAuthenticated = ref(false);
  const user = ref<User | null>(null);
  const hasAttemptedLogin = ref(false); // Добавляем свойство

  const loginUser = async (credentials: { email: string; password: string }) => {
    try {
      const response = await login(credentials);
      if (response.result) {
        const profile = await getProfile();
        user.value = profile;
        isAuthenticated.value = true;
        hasAttemptedLogin.value = true; // Устанавливаем флаг после попытки входа
      }
    } catch (error: any) {
      isAuthenticated.value = false;
      user.value = null;
      hasAttemptedLogin.value = true; // Устанавливаем флаг даже при ошибке
      throw error;
    }
  };

  const logoutUser = async () => {
    try {
      const response = await logout();
      if (response.result) {
        isAuthenticated.value = false;
        user.value = null;
        hasAttemptedLogin.value = false; // Сбрасываем флаг при выходе
      }
    } catch (error: any) {
      throw error;
    }
  };

  const registerUser = async (userInfo: {
    email: string;
    password: string;
    name: string;
    surname: string;
  }) => {
    try {
      const response = await register(userInfo);
      if (response.result) {
        const profile = await getProfile();
        user.value = profile;
        isAuthenticated.value = true;
        hasAttemptedLogin.value = true; // Устанавливаем флаг после регистрации
      }
    } catch (error: any) {
      isAuthenticated.value = false;
      user.value = null;
      hasAttemptedLogin.value = true; // Устанавливаем флаг даже при ошибке
      throw error;
    }
  };

  const checkSession = async () => {
    try {
      const profile = await getProfile();
      user.value = profile;
      isAuthenticated.value = true;
      return true;
    } catch (error: any) {
      isAuthenticated.value = false;
      user.value = null;
      return false;
    }
  };

  // Добавляем методы для работы с избранным
  const addFavorite = async (movieId: string) => {
    try {
      await addToFavorites(movieId);
      if (user.value) {
        user.value.favorites = [...(user.value.favorites || []), movieId];
      }
    } catch (error: any) {
      throw error;
    }
  };

  const removeFavorite = async (movieId: string) => {
    try {
      await removeFromFavorites(movieId);
      if (user.value) {
        user.value.favorites = user.value.favorites.filter((id) => id !== movieId);
      }
    } catch (error: any) {
      throw error;
    }
  };

  return {
    isAuthenticated,
    user,
    hasAttemptedLogin,
    loginUser,
    logoutUser,
    registerUser,
    checkSession,
    addFavorite,
    removeFavorite,
  };
});