import api from '@/api/config';
import { useErrorStore } from '@/stores/error';
import type { User, Error } from '@/types';

export async function getProfile(): Promise<User> {
  try {
    const response = await api.get<User>('/profile');
    return response.data;
  } catch (error: any) {
    if (!error.response && error.message === 'Network Error') {
      useErrorStore().setError({
        message: 'Ошибка соединения. Проверьте подключение к интернету.',
        retry: getProfile,
      });
      throw new Error('Ошибка соединения. Проверьте подключение к интернету.');
    }
    if (error.response?.status === 401) {
      throw new Error('Пользователь не авторизован');
    }
    throw new Error((error.response?.data as Error)?.error || 'Ошибка получения профиля');
  }
}