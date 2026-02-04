import api from '../instance';
import type { Movie } from '@/types';

export const getTopMovies = async (): Promise<Movie[]> => {
  try {
    const response = await api.get<Movie[]>('/movie/top10');
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить топ-10 фильмов',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};