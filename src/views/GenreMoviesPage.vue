<template>
  <Transition name="appear" appear v-if="!loading">
    <div class="genre-movies-page">
      <AppHeader />
      <section class="genre-movies">
        <h2 class="genre-movies__title">Фильмы жанра {{ capitalizedGenre }}</h2>
        <div v-if="!movies?.length" class="no-movies">
          Фильмы в жанре {{ capitalizedGenre }} не найдены
        </div>
        <TransitionGroup v-else name="movie-list" tag="div" class="genre-movies__grid">
          <div
            v-for="movie in visibleMovies"
            :key="movie.id"
            class="genre-movies__item"
            :title="`${movie.title} (${movie.releaseYear})`"
            @click="navigateToMovie(router, movie.id.toString())"
          >
            <MoviePoster
              :posterUrl="movie.posterUrl"
              :alt="movie.title"
              :placeholderText="movie.title"
            />
          </div>
        </TransitionGroup>
        <div class="load-more" v-if="hasMoreMovies">
          <ButtonWithText @click="loadMore">Показать ещё</ButtonWithText>
        </div>
      </section>
      <AppFooter />
    </div>
  </Transition>
  <LoadingSpinner v-else />
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useMovies } from '@/composables/useMovies';
import { capitalizeFirstLetter } from '@/utils/format';
import { navigateToMovie } from '@/utils/navigation';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import ButtonWithText from '@/components/ui/ButtonWithText.vue';
import MoviePoster from '@/components/MoviePoster.vue';
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue';

const route = useRoute();
const router = useRouter();
const { movies, loading, fetchMoviesByGenre } = useMovies();
const visibleCount = ref(10);

const genre = computed(() => route.params.genre as string);
const capitalizedGenre = computed(() => capitalizeFirstLetter(genre.value));

const visibleMovies = computed(() => {
  return (movies.value ?? [])
    .sort((a, b) => b.tmdbRating - a.tmdbRating)
    .slice(0, visibleCount.value);
});

const hasMoreMovies = computed(() => {
  return visibleCount.value < (movies.value?.length ?? 0);
});

const loadMore = () => {
  visibleCount.value += 10;
};

const fetchMovies = async () => {
  try {
    await fetchMoviesByGenre(genre.value);
    visibleCount.value = 10;
  } catch (error) {
    // Ошибка обрабатывается в useMovies
  }
};

onMounted(() => {
  fetchMovies();
});
watch(() => route.params.genre, () => fetchMovies());
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.genre-movies-page {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Обеспечивает видимость анимации */
  overflow: hidden; /* Предотвращает выход контента */
}

.genre-movies {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-xxxxl;

  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
    margin-bottom: $spacing-base;
  }
}

.genre-movies__title {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-md;
  margin-bottom: $spacing-xxl;
  color: $white-color;

  @media (max-width: 767px) {
    font-size: $font-size-base;
  }
}

.genre-movies__grid {
  display: grid;
  margin-bottom: $spacing-xxl;
  grid-template-columns: repeat(auto-fill, minmax(224px, 1fr));
  row-gap: $spacing-xl;
  column-gap: $spacing-lg;
}

.genre-movies__item {
  position: relative;
  transition: $transition-transform;
  cursor: pointer;
  border-radius: $border-radius-md;
  box-shadow: $shadow-glow;

  &:hover {
    transform: scale(1.05);
    z-index: 1;
  }
}

.load-more {
  display: flex;
  justify-content: center;
}

.no-movies {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-md;
  color: $white-color;
}

/* Анимации для списка фильмов */
.movie-list-enter-active,
.movie-list-leave-active {
  transition: all 0.3s ease;
}

.movie-list-enter-from,
.movie-list-leave-to {
  opacity: 0;
  transform: translateY(20px);
}

.movie-list-move {
  transition: transform 0.3s ease;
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