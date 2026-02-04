import api from '@/api/config';
import { useErrorStore } from '@/stores/error';
import type { AuthInfo, SuccessfulResult, Error } from '@/types';

export async function login(credentials: AuthInfo): Promise<SuccessfulResult> {
  try {
    const response = await api.post<SuccessfulResult>('/auth/login', credentials, {
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    });
    return response.data;
  } catch (error: any) {
    if (!error.response && error.message === 'Network Error') {
      useErrorStore().setError({
        message: 'Ошибка соединения. Проверьте подключение к интернету.',
        retry: () => login(credentials),
      });
      throw new Error('Ошибка соединения. Проверьте подключение к интернету.');
    }
    const errorMessage =
      error.response?.status === 400
        ? 'Неверный email или пароль'
        : (error.response?.data as Error)?.error || 'Ошибка авторизации';
    throw new Error(errorMessage);
  }
}