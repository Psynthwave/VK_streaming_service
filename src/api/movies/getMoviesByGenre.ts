import api from '../instance';
import type { Movie } from '@/types';

export const getMoviesByGenre = async (genre: string): Promise<Movie[]> => {
  try {
    const response = await api.get<Movie[]>('/movie', {
      params: {
        genre,
      },
    });
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить фильмы',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};