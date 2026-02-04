<template>
  <MovieInfoCard :movie="movie || defaultMovie">
    <template #actions>
      <ButtonWithText
        variant="outline"
        @click="navigateToMovie(router, movie?.id.toString() || '')"
      >
        О фильме
      </ButtonWithText>
      <ButtonWithIcon
        variant="outline"
        @click="toggleFavorite"
        :class="{ 'favorite-active': isFavorite }"
      >
        <component :is="isFavorite ? FilledHeartIcon : HeartIcon" />
      </ButtonWithIcon>
      <ButtonWithIcon @click="fetchRandomMovie"><RefreshIcon /></ButtonWithIcon>
    </template>
  </MovieInfoCard>
</template>

<script setup lang="ts">
import { onMounted, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useMovies } from '@/composables/useMovies';
import { useAuthStore } from '@/stores/auth';
import { navigateToMovie } from '@/utils/navigation';
import MovieInfoCard from './MovieInfoCard.vue';
import ButtonWithText from './ui/ButtonWithText.vue';
import ButtonWithIcon from './ui/ButtonWithIcon.vue';
import HeartIcon from './icons/HeartIcon.vue';
import FilledHeartIcon from './icons/FilledHeartIcon.vue';
import RefreshIcon from './icons/RefreshIcon.vue';
import type { Movie } from '@/types';

const router = useRouter();
const authStore = useAuthStore();
const { movie, fetchRandomMovie } = useMovies();

const defaultMovie: Movie = {
  id: 0,
  title: 'Загрузка...',
  originalTitle: '',
  language: '',
  releaseYear: 0,
  releaseDate: '',
  genres: [],
  plot: '',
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

const isFavorite = computed(() => {
  return authStore.user?.favorites?.includes(movie.value?.id.toString() || '') || false;
});

const toggleFavorite = async () => {
  if (!authStore.isAuthenticated) {
    window.dispatchEvent(new CustomEvent('open-login-modal'));
    return;
  }

  if (!movie.value) return;

  try {
    if (isFavorite.value) {
      await authStore.removeFavorite(movie.value.id.toString());
    } else {
      await authStore.addFavorite(movie.value.id.toString());
    }
  } catch (error) {
    console.error('Ошибка при изменении избранного:', error);
  }
};

onMounted(() => {
  fetchRandomMovie();
});
</script>