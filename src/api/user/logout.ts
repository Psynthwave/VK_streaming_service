import api from '@/api/config';
import { useErrorStore } from '@/stores/error';
import type { SuccessfulResult } from '@/types';

export async function logout(): Promise<SuccessfulResult> {
  try {
    const response = await api.get<SuccessfulResult>('/auth/logout');
    return response.data;
  } catch (error: any) {
    if (!error.response && error.message === 'Network Error') {
      useErrorStore().setError({
        message: 'Ошибка соединения. Проверьте подключение к интернету.',
        retry: logout,
      });
      throw new Error('Ошибка соединения. Проверьте подключение к интернету.');
    }
    throw new Error('Ошибка при выходе из системы');
  }
}