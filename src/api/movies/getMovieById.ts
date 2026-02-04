import api from '../instance';
import type { Movie } from '@/types';

export const getMovieById = async (id: string): Promise<Movie> => {
  try {
    const response = await api.get<Movie>(`/movie/${id}`);
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить данные фильма',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};