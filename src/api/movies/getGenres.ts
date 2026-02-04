import api from '../instance';

export const getGenres = async (): Promise<string[]> => {
  try {
    const response = await api.get<string[]>('/movie/genres');
    return response.data;
  } catch (error: any) {
    throw {
      message: error.response?.data?.message || 'Не удалось загрузить список жанров',
      code: error.response?.data?.code,
      status: error.response?.status,
    };
  }
};