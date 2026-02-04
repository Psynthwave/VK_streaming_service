import { defineStore } from 'pinia';
import { ref } from 'vue';

export interface ErrorPayload {
  message: string;
  type?: 'error' | 'info'; // Новый параметр для типа сообщения
  retry?: () => void;
}

export const useErrorStore = defineStore('error', () => {
  const error = ref<ErrorPayload | null>(null);

  const setError = (payload: ErrorPayload) => {
    error.value = {
      ...payload,
      type: payload.type || 'error', // По умолчанию тип 'error'
    };
    // Очищаем только сообщения типа 'error' через 30 секунд
    if (payload.type === 'error') {
      setTimeout(() => {
        error.value = null;
      }, 30000);
    }
  };

  const clearError = () => {
    error.value = null;
  };

  const retry = () => {
    if (error.value?.retry) {
      error.value.retry();
    }
    error.value = null;
  };

  return { error, setError, clearError, retry };
});