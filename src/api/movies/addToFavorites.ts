import api from '../instance';
import type { FavoritesBody } from '@/types';

export const addToFavorites = async (movieId: string): Promise<void> => {
  try {
    const body: FavoritesBody = { id: movieId };
    await api.post('/favorites', body);
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось добавить фильм в избранное',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};