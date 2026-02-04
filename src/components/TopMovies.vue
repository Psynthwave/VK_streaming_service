<template>
  <section class="top-movies">
    <h2 class="top-movies__title">Топ 10 фильмов</h2>
    <LoadingSpinner v-if="loading" />
    <div v-else class="top-movies__grid">
      <div
        v-for="(movie, index) in movies"
        :key="movie.id"
        class="top-movies__item"
        :title="`${index + 1}. ${movie.title} (${movie.releaseYear})`"
        @click="navigateToMovie(router, movie.id.toString())"
      >
        <div class="movie-number">{{ index + 1 }}</div>
        <MoviePoster :posterUrl="movie.posterUrl" :alt="movie.title" />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useMovies } from '@/composables/useMovies';
import { navigateToMovie } from '@/utils/navigation';
import MoviePoster from './MoviePoster.vue';
import LoadingSpinner from './ui/LoadingSpinner.vue';

const router = useRouter();
const { movies, loading, fetchTopMovies } = useMovies();

onMounted(() => {
  fetchTopMovies();
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.top-movies {
  margin-bottom: $spacing-xxxxl;
  
  @media (max-width: 767px) {
    margin-bottom: $spacing-sm;
  }
}

.top-movies__title {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-md;
  margin-bottom: $spacing-xxl;
  color: $white-color;

  @media (max-width: 767px) {
    font-size: $font-size-base;
    margin-bottom: $spacing-lg;
  }
}

.top-movies__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(224px, 1fr));
  row-gap: $spacing-xl;
  column-gap: $spacing-lg;

  @media (max-width: 767px) {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(224px, 1fr));
    grid-auto-flow: column;
    overflow-x: auto;
    padding: $spacing-base;
    gap: $spacing-lg;
    scrollbar-width: none;
    -ms-overflow-style: none;
    background-color: transparent;

    &::-webkit-scrollbar {
      display: none;
    }
  }
}

.top-movies__item {
  position: relative;
  transition: $transition-transform;
  cursor: pointer;
  border-radius: $border-radius-md;
  box-shadow: $shadow-glow;

  &:hover {
    transform: scale(1.05);
    z-index: 1;
  }

  @media (max-width: 767px) {
    flex: 0 0 224px; // Фиксированная ширина 224px
    min-width: 224px;
    &:hover {
      transform: none; // Отключаем эффект масштабирования на мобильных
    }
  }
}

.movie-number {
  position: absolute;
  top: -15px;
  left: -15px;
  padding: 8px $spacing-base;
  border-radius: $border-radius-circle;
  background: $white-color;
  color: $purple-number-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
  z-index: 100;
}
</style>
