import api from '@/api/config';
import { useErrorStore } from '@/stores/error';
import type { SuccessfulResult, Error } from '@/types';

export async function register(userInfo: {
  email: string;
  password: string;
  name: string;
  surname: string;
}): Promise<SuccessfulResult> {
  try {
    const response = await api.post<SuccessfulResult>('/user', userInfo, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  } catch (error: any) {
    if (!error.response && error.message === 'Network Error') {
      useErrorStore().setError({
        message: 'Ошибка соединения. Проверьте подключение к интернету.',
        retry: () => register(userInfo),
      });
      throw new Error('Ошибка соединения. Проверьте подключение к интернету.');
    }
    const errorMessage =
      error.response?.status === 409
        ? 'Пользователь уже существует'
        : (error.response?.data as Error)?.error || 'Ошибка при регистрации';
    throw new Error(errorMessage);
  }
}