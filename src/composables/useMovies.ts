import { ref } from 'vue';
import { useErrorStore } from '@/stores/error';
import { getRandomMovie } from '@/api/movies/getRandomMovie';
import { getTopMovies } from '@/api/movies/getTopMovies';
import { getMovieById } from '@/api/movies/getMovieById';
import { searchMovies } from '@/api/movies/searchMovies';
import { getMoviesByGenre } from '@/api/movies/getMoviesByGenre';
import { getGenres } from '@/api/movies/getGenres';
import type { Movie } from '@/types';

export function useMovies() {
  const errorStore = useErrorStore();
  const loading = ref(false);
  const movies = ref<Movie[]>([]);
  const movie = ref<Movie | null>(null);

  const fetchRandomMovie = async () => {
    try {
      loading.value = true;
      const data = await getRandomMovie();
      movie.value = data;
      return data;
    } catch (error) {
      errorStore.setError({
        message: 'Ошибка при загрузке случайного фильма',
        retry: fetchRandomMovie,
      });
      movie.value = {
        id: 0,
        title: 'Ошибка загрузки',
        originalTitle: '',
        language: '',
        releaseYear: 0,
        releaseDate: '',
        genres: [],
        plot: 'Попробуйте обновить страницу',
        runtime: 0,
        budget: '',
        revenue: '',
        homepage: '',
        status: '',
        posterUrl: '',
        backdropUrl: '',
        trailerUrl: '',
        trailerYoutubeId: '',
        tmdbRating: 0,
        searchL: '',
        keywords: [],
        countriesOfOrigin: [],
        languages: [],
        cast: [],
        director: '',
        production: '',
        awardsSummary: '',
      };
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const fetchTopMovies = async () => {
    try {
      loading.value = true;
      const data = await getTopMovies();
      movies.value = data;
      return data;
    } catch (error) {
      errorStore.setError({
        message: 'Не удалось загрузить топ-10 фильмов',
        retry: fetchTopMovies,
      });
      movies.value = [];
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const fetchMovieById = async (id: string) => {
    try {
      loading.value = true;
      const data = await getMovieById(id);
      movie.value = data;
      return data;
    } catch (error) {
      errorStore.setError({
        message: 'Не удалось загрузить данные фильма',
        retry: () => fetchMovieById(id),
      });
      movie.value = {
        id: 0,
        title: 'Ошибка загрузки',
        originalTitle: '',
        language: '',
        releaseYear: 0,
        releaseDate: '',
        genres: [],
        plot: 'Попробуйте обновить страницу',
        runtime: 0,
        budget: '',
        revenue: '',
        homepage: '',
        status: '',
        posterUrl: '',
        backdropUrl: '',
        trailerUrl: '',
        trailerYoutubeId: '',
        tmdbRating: 0,
        searchL: '',
        keywords: [],
        countriesOfOrigin: [],
        languages: [],
        cast: [],
        director: '',
        production: '',
        awardsSummary: '',
      };
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const fetchMoviesByGenre = async (genre: string) => {
    try {
      loading.value = true;
      console.log(`Загрузка фильмов для жанра: ${genre}`);
      const data = await getMoviesByGenre(genre);
      movies.value = Array.isArray(data)
        ? data.sort((a, b) => b.tmdbRating - a.tmdbRating) // Сортировка по рейтингу (убывание)
        : [];
      console.log(`Успешно загружено ${movies.value.length} фильмов для жанра ${genre}`);
      return data;
    } catch (error: any) {
      console.error(`Ошибка загрузки фильмов для жанра ${genre}:`, error);
      errorStore.setError({
        message: 'Не удалось загрузить фильмы',
        retry: () => fetchMoviesByGenre(genre),
      });
      movies.value = [];
      throw error;
    } finally {
      loading.value = false;
    }
  };

  const fetchGenres = async () => {
    try {
      loading.value = true;
      const data = await getGenres();
      return data;
    } catch (error) {
      errorStore.setError({
        message: 'Не удалось загрузить список жанров',
        retry: fetchGenres,
      });
      return [];
    } finally {
      loading.value = false;
    }
  };

  const searchMoviesByQuery = async (query: string) => {
    try {
      loading.value = true;
      const data = await searchMovies(query);
      movies.value = Array.isArray(data) ? data : [];
      return data;
    } catch (error) {
      errorStore.setError({
        message: 'Ошибка при поиске фильмов',
        retry: () => searchMoviesByQuery(query),
      });
      movies.value = [];
      throw error;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    movies,
    movie,
    fetchRandomMovie,
    fetchTopMovies,
    fetchMovieById,
    fetchMoviesByGenre,
    fetchGenres,
    searchMoviesByQuery,
  };
}