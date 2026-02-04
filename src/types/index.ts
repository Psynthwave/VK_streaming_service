/**
 * Интерфейс фильма
 */
export interface Movie {
  id: number;
  title: string;
  originalTitle: string;
  language: string;
  releaseYear: number;
  releaseDate: string;
  genres: string[];
  plot: string;
  runtime: number;
  budget: string;
  revenue: string;
  homepage: string;
  status: string;
  posterUrl: string;
  backdropUrl: string;
  trailerUrl: string;
  trailerYoutubeId: string;
  tmdbRating: number;
  searchL: string;
  keywords: string[];
  countriesOfOrigin: string[];
  languages: string[];
  cast: string[];
  director: string;
  production: string;
  awardsSummary: string;
}

/**
 * Интерфейс пользователя
 */
export interface User {
  name: string;
  surname: string;
  email: string;
  favorites: string[];
}

/**
 * Данные для авторизации
 */
export interface AuthInfo {
  email: string;
  password: string;
}

/**
 * Успешный результат операции
 */
export interface SuccessfulResult {
  result?: boolean;
  success?: boolean; // Добавляем для поддержки { success: true }
}

/**
 * Ошибка API
 */
export interface Error {
  error: string;
}

/**
 * Данные для регистрации
 */
export interface RegisterData {
  email: string;
  password: string;
  name: string;
  surname: string;
}

/**
 * Ответ API
 */
export interface ApiResponse {
  code: number;
  type: string;
  message: string;
}

/**
 * Тело запроса для избранного
 */
export interface FavoritesBody {
  id: string;
}

/**
 * Ответ с пагинацией
 */
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
}