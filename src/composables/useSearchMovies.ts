import { ref } from 'vue';
import { debounce } from 'lodash-es';
import { searchMovies } from '@/api/movies/searchMovies';
import { useErrorStore } from '@/stores/error';
import type { Movie } from '@/types';

export function useSearchMovies() {
  const errorStore = useErrorStore();
  const searchQuery = ref('');
  const searchResults = ref<Movie[]>([]);
  const isLoading = ref(false);
  const searchError = ref('');
  const showResults = ref(false);

  const searchMoviesDebounced = debounce(async (query: string) => {
    if (query.length < 2) {
      searchResults.value = [];
      searchError.value = '';
      return;
    }
    try {
      isLoading.value = true;
      searchError.value = '';
      const results = await searchMovies(query);
      searchResults.value = results;
      if (results.length === 0) {
        searchError.value = 'Ничего не найдено';
      }
    } catch (error: any) {
      console.error('Search error:', error); // Добавляем логирование
      const errorMessage = error.message || 'Ошибка при поиске фильмов';
      searchError.value = errorMessage;
      errorStore.setError({
        message: errorMessage,
        retry: () => searchMoviesDebounced(query),
      });
      searchResults.value = [];
    } finally {
      isLoading.value = false;
    }
  }, 300);

  const handleSearchInput = () => {
    searchMoviesDebounced(searchQuery.value);
  };

  const showSearchResults = () => {
    showResults.value = true;
  };

  const hideSearchResults = () => {
    setTimeout(() => {
      showResults.value = false;
    }, 200);
  };

  const clearSearch = () => {
    searchQuery.value = '';
    searchResults.value = [];
    searchError.value = '';
    showResults.value = false;
  };

  return {
    searchQuery,
    searchResults,
    isLoading,
    searchError,
    showResults,
    handleSearchInput,
    showSearchResults,
    hideSearchResults,
    clearSearch,
  };
}