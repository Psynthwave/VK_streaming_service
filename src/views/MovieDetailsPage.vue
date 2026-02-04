<template>
  <Transition name="appear" appear>
    <div class="movie-details">
      <AppHeader />
      <section class="section-movie-card">
        <MovieInfoCard :movie="movie || defaultMovie" />
      </section>
      <section class="section-film-info">
        <div>
          <MovieInfo :movie="movie || defaultMovie" />
        </div>
      </section>
      <AppFooter />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import { watch } from 'vue';
import { useRoute } from 'vue-router';
import { useMovies } from '@/composables/useMovies';
import AppHeader from '@/components/AppHeader.vue';
import MovieInfo from '@/components/MovieInfo.vue';
import AppFooter from '@/components/AppFooter.vue';
import MovieInfoCard from '@/components/MovieInfoCard.vue';
import type { Movie } from '@/types';

const route = useRoute();
const { movie, loading, fetchMovieById } = useMovies();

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

watch(
  () => route.params.id,
  (newId) => {
    if (newId) {
      fetchMovieById(newId as string);
    }
  },
  { immediate: true }
);
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.movie-details {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Обеспечивает видимость анимации */
  overflow: hidden; /* Предотвращает выход контента */
}

.section-movie-card {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-lg;

  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
  }
}

.section-film-info {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-xxxxl;

  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
    margin-bottom: $spacing-base;
  }
}

/* Стили для начальной анимации (fade) */
.appear-enter-active {
  transition: opacity 0.5s ease;
}

.appear-enter-from {
  opacity: 0;
}
</style>