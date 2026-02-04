<template>
  <div class="movie-info">
    <h3>О фильме</h3>
    <div v-if="hasAdditionalInfo" class="info-list">
      <div class="info-item" v-if="movie.language">
        <span class="info-label">Язык оригинала:</span>
        <span class="info-value">{{ formatLanguage(movie.language) }}</span>
      </div>

      <div class="info-item" v-if="movie.budget">
        <span class="info-label">Бюджет:</span>
        <span class="info-value">{{ formatCurrency(movie.budget) }}</span>
      </div>

      <div class="info-item" v-if="movie.revenue">
        <span class="info-label">Выручка:</span>
        <span class="info-value">{{ formatCurrency(movie.revenue) }}</span>
      </div>

      <div class="info-item" v-if="movie.director">
        <span class="info-label">Режиссер:</span>
        <span class="info-value">{{ movie.director }}</span>
      </div>

      <div class="info-item" v-if="movie.production">
        <span class="info-label">Производство:</span>
        <span class="info-value">{{ movie.production }}</span>
      </div>

      <div class="info-item" v-if="movie.awardsSummary">
        <span class="info-label">Награды:</span>
        <span class="info-value">{{ movie.awardsSummary }}</span>
      </div>

      <div class="info-item" v-if="movie.countriesOfOrigin?.length">
        <span class="info-label">Страны:</span>
        <span class="info-value">{{ movie.countriesOfOrigin.join(', ') }}</span>
      </div>

      <div class="info-item" v-if="movie.cast?.length">
        <span class="info-label">Актеры:</span>
        <span class="info-value">{{ movie.cast.join(', ') }}</span>
      </div>
    </div>
    <p v-else class="no-data-message">К сожалению, данных о фильме нет</p>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { formatCurrency, formatLanguage } from '@/utils/format';
import type { Movie } from '@/types';

const props = defineProps<{
  movie: Movie;
}>();

const hasAdditionalInfo = computed(() => {
  return (
    props.movie.language ||
    props.movie.budget ||
    props.movie.revenue ||
    props.movie.director ||
    props.movie.production ||
    props.movie.awardsSummary ||
    props.movie.countriesOfOrigin?.length ||
    props.movie.cast?.length
  );
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.movie-info {
  h3 {
    font-family: $font-family;
    font-weight: $font-weight-bold;
    font-size: $font-size-lg;
    color: $white-color;
    margin-bottom: $spacing-md;

    @media (max-width: 767px) {
    font-size: $font-size-base;
  }
  }
}

.info-list {
  display: flex;
  flex-direction: column;
  gap: $spacing-sm;
}

.info-item {
  display: flex;
  align-items: center;
  margin-bottom: $spacing-sm;
  gap: $spacing-lg;
}

.info-label {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-sm;
  color: $translucent-white-color;
  width: 150px; // Фиксированная ширина для выравнивания
  flex-shrink: 0;
}

.info-value {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  color: $white-color;
  flex: 1;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}

.no-data-message {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  color: $translucent-white-color;
  font-style: $font-style-italic;
}
</style>
