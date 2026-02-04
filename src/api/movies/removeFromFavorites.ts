import api from '../instance';

export const removeFromFavorites = async (movieId: string): Promise<void> => {
  try {
    await api.delete(`/favorites/${movieId}`);
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось удалить фильм из избранного',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};