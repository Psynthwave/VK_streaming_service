import api from '../instance';
import type { Movie } from '@/types';

export const searchMovies = async (query: string): Promise<Movie[]> => {
  try {
    const response = await api.get<Movie[]>('/movie', {
      params: {
        title: query,
      },
    });
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Ошибка при поиске фильмов',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};