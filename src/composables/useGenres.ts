import { ref } from 'vue';
import type { Router } from 'vue-router';
import { useMovies } from '@/composables/useMovies';
import { capitalizeFirstLetter } from '@/utils/format';
import { navigateToGenre } from '@/utils/navigation';
import { getRandomElement } from '@/utils/array';
import type { Movie } from '@/types';

export function useGenres() {
  const { fetchGenres, fetchMoviesByGenre, loading } = useMovies();
  const genres = ref<string[]>([]);
  const genreMovies = ref<Record<string, Movie>>({});

  const fetchGenresData = async () => {
    try {
      const rawGenres = await fetchGenres();
      genres.value = rawGenres.map((genre) => capitalizeFirstLetter(genre));

      const moviePromises = rawGenres.map(async (genre) => {
        const movies = await fetchMoviesByGenre(genre);
        const randomMovie = getRandomElement(movies);
        if (randomMovie && randomMovie.posterUrl) {
          return { genre: capitalizeFirstLetter(genre), movie: randomMovie };
        }
        return null;
      });

      const results = await Promise.all(moviePromises);
      genreMovies.value = {};
      results.forEach((result) => {
        if (result) {
          genreMovies.value[result.genre] = result.movie;
        }
      });
    } catch (error) {
      genres.value = [];
      genreMovies.value = {};
      throw error;
    }
  };

  return {
    genres,
    genreMovies,
    loading,
    fetchGenresData,
    fetchMoviesByGenre,
    goToGenre: (router: Router, genre: string) => navigateToGenre(router, genre),
  };
}