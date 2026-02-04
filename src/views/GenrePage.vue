<template>
  <Transition name="appear" appear v-if="!loading">
    <div class="genres-page">
      <AppHeader />
      <main class="main-content">
        <h1 class="title">Жанры фильмов</h1>
        <div class="genres-grid">
          <div
            v-for="genre in genres"
            :key="genre"
            class="genre-card"
            @click="goToGenre(router, genre)"
          >
            <div class="genre-image-wrapper">
              <MoviePoster
                :posterUrl="genreMovies[genre]?.posterUrl || ''"
                :alt="genre"
                :placeholderText="genre"
              />
            </div>
            <div class="genre-name">{{ genre }}</div>
          </div>
        </div>
      </main>
      <AppFooter />
    </div>
  </Transition>
  <LoadingSpinner v-else />
</template>

<script setup lang="ts">
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useGenres } from '@/composables/useGenres';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import MoviePoster from '@/components/MoviePoster.vue';
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue';

const router = useRouter();
const { genres, genreMovies, loading, fetchGenresData, goToGenre } = useGenres();

onMounted(() => {
  fetchGenresData();
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.genres-page {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Обеспечивает видимость анимации */
  overflow: hidden; /* Предотвращает выход контента */
}

.main-content {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-xxxxl;

  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
    margin-bottom: $spacing-base;
  }
}

.title {
  color: $white-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-md;
  margin-bottom: $spacing-lg;

  @media (max-width: 767px) {
    font-size: $font-size-base;
  }
}

.genres-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: $spacing-base;
}

.genre-card {
  background: linear-gradient(
      180deg,
      $black-base 0%,
      $dark-gray-translucent 100%
    ),
    linear-gradient(90deg, $blue-translucent 0%, $purple-translucent 100%);
  border-radius: $border-radius-rating;
  box-shadow: $shadow-glow;
  overflow: hidden;
  cursor: pointer;
  transition: $transition-transform;

  &:hover {
    transform: scale(1.05);
  }
}

.genre-image-wrapper {
  position: relative;
  width: 100%;
  height: 0;
  padding-bottom: $padding-aspect-ratio;
  overflow: hidden;

  @media (max-width: 767px) {
    padding-bottom: 100%;
  }
}

.genre-name {
  padding: $spacing-md;
  text-align: center;
  color: $white-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
}

/* Стили для начальной анимации (slide) */
.appear-enter-active {
  transition: all 0.5s ease-out;
}

.appear-enter-from {
  transform: translateX(-100%);
  opacity: 0;
}
</style>