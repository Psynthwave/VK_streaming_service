<template>
  <div class="movie-meta">
    <span class="rating" :class="useRatingClass(tmdbRating)">
      <StarIcon />{{ tmdbRating.toFixed(1) }}
    </span>
    <span class="year">{{ releaseYear }}</span>
    <span v-if="firstGenreOnly && genres[0]" class="genre">{{ genres[0] }}</span>
    <span v-else class="genres">
      <span v-for="genre in genres" :key="genre" class="genre-tag">
        {{ genre }}
      </span>
    </span>
    <span class="duration">{{ formatDuration(runtime) }}</span>
  </div>
</template>

<script setup lang="ts">
import { useRatingClass } from '@/utils/rating';
import { formatDuration } from '@/utils/format';
import StarIcon from './icons/StarIcon.vue';
import type { Movie } from '@/types';

defineProps<{
  tmdbRating: Movie['tmdbRating'];
  releaseYear: Movie['releaseYear'];
  genres: Movie['genres'];
  runtime: Movie['runtime'];
  firstGenreOnly?: boolean;
}>();
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.movie-meta {
  display: flex;
  align-items: center;
  gap: $spacing-md;
  flex-wrap: wrap;
}

.rating,
.year,
.genre,
.duration,
.genre-tag {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-sm;
  color: $translucent-white-color;
}

.rating {
  display: flex;
  align-items: center;
  border-radius: $border-radius-md;
  padding: 4px $spacing-sm;

  svg {
    margin-right: 5px;
    width: 14px;
    height: 14px;
  }

  &.rating-high {
    background: $rating-high-color;
  }

  &.rating-good {
    background: $rating-good-color;
  }

  &.rating-medium {
    background: $rating-medium-color;
  }

  &.rating-low {
    background: $red-error-color;
  }
}

.genres {
  display: flex;
  align-items: center;
  gap: $spacing-sm;
}
</style>