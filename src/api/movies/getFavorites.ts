import api from '../instance';
import type { Movie } from '@/types';

export const getFavorites = async (): Promise<Movie[]> => {
  try {
    const response = await api.get<Movie[]>('/favorites');
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить избранные фильмы',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};