import api from '../instance';
import type { Movie } from '@/types';

export const getRandomMovie = async (): Promise<Movie> => {
  try {
    const response = await api.get<Movie>('/movie/random');
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить случайный фильм',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};