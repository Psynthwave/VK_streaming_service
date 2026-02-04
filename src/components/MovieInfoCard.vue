<template>
  <section class="movie-card">
    <div class="movie-content">
      <div class="movie-info">
        <MovieMeta
          :tmdbRating="movie.tmdbRating"
          :releaseYear="movie.releaseYear"
          :genres="movie.genres"
          :runtime="movie.runtime"
        />

        <h2 class="movie-title">{{ movie.title }}</h2>
        <p class="original-title" v-if="movie.originalTitle !== movie.title">
          {{ movie.originalTitle }}
        </p>

        <p class="movie-description">{{ truncateText(movie.plot, 500) }}</p>

        <div class="movie-actions">
          <ButtonWithText
            v-if="hasValidTrailer"
            @click="showTrailer"
            :disabled="isModalOpen"
            class="trailer-button"
          >
            Трейлер
          </ButtonWithText>
          <slot name="actions">
            <ButtonWithIcon
              variant="outline"
              @click="toggleFavorite"
              :class="{ 'favorite-active': isFavorite }"
            >
              <component :is="isFavorite ? FilledHeartIcon : HeartIcon" />
            </ButtonWithIcon>
          </slot>
        </div>
      </div>

      <div class="movie-poster">
        <img v-if="movie.posterUrl" :src="movie.posterUrl" :alt="movie.title" />
        <div v-else class="poster-placeholder">
          <span>No poster</span>
        </div>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="isModalOpen" class="modal-overlay" @click="closeModal">
        <div class="modal-content" @click.stop>
          <button class="modal-close" @click="closeModal">✕</button>
          <div v-if="!hasValidTrailer" class="modal-error">
            <p>Трейлер недоступен</p>
          </div>
          <div v-else class="modal-video">
            <iframe
              :src="embedTrailerUrl"
              frameborder="0"
              allowfullscreen
              allow="autoplay; encrypted-media"
              title="Трейлер фильма"
            ></iframe>
          </div>
        </div>
      </div>
    </Teleport>
  </section>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useAuthStore } from '@/stores/auth';
import ButtonWithText from './ui/ButtonWithText.vue';
import ButtonWithIcon from './ui/ButtonWithIcon.vue';
import MovieMeta from './MovieMeta.vue';
import HeartIcon from './icons/HeartIcon.vue';
import FilledHeartIcon from './icons/FilledHeartIcon.vue';
import { truncateText } from '@/utils/format';
import type { Movie } from '@/types';

const props = defineProps<{
  movie: Movie;
}>();

const authStore = useAuthStore();
const isModalOpen = ref(false);

const isFavorite = computed(() => {
  return authStore.user?.favorites?.includes(props.movie.id.toString()) || false;
});

const hasValidTrailer = computed(() => {
  return !!props.movie.trailerYoutubeId || !!props.movie.trailerUrl;
});

const embedTrailerUrl = computed(() => {
  if (props.movie.trailerYoutubeId) {
    return `https://www.youtube.com/embed/${props.movie.trailerYoutubeId}?autoplay=1&rel=0`;
  }
  if (props.movie.trailerUrl) {
    const youtubeId = extractYoutubeId(props.movie.trailerUrl);
    if (youtubeId) {
      return `https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`;
    }
  }
  return '';
});

const extractYoutubeId = (url: string): string | null => {
  const regex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
  const match = url.match(regex);
  return match ? match[1] : null;
};

const showTrailer = () => {
  if (hasValidTrailer.value) {
    isModalOpen.value = true;
  }
};

const closeModal = () => {
  isModalOpen.value = false;
};

const toggleFavorite = async () => {
  if (!authStore.isAuthenticated) {
    window.dispatchEvent(new CustomEvent('open-login-modal'));
    return;
  }

  try {
    if (isFavorite.value) {
      await authStore.removeFavorite(props.movie.id.toString());
    } else {
      await authStore.addFavorite(props.movie.id.toString());
    }
  } catch (error) {
    console.error('Ошибка при изменении избранного:', error);
  }
};
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.movie-card {
  margin-bottom: $spacing-lg;
}

.movie-content {
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 767px) {
    flex-direction: column;
  }
}

.movie-info {
  margin-right: $spacing-base;
  max-width: 700px;
  display: flex;
  flex-direction: column;

  @media (max-width: 767px) {
    margin-top: $spacing-md;
    order: 1;
    margin-right: 0;
  }
}

.movie-title {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-lg;
  color: $white-color;
  margin-bottom: 8px;

  @media (max-width: 767px) {
    font-size: $font-size-base;
  }
}

.original-title {
  margin-bottom: $spacing-md;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
  color: $white-color;
  font-style: $font-style-italic;
}

.movie-description {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  color: $translucent-white-color;
  margin-bottom: $spacing-xl;

  @media (max-width: 767px) {
    margin-bottom: $spacing-base;
    font-size: $font-size-sm;
  }
}

.movie-actions {
  display: flex;
  gap: $spacing-sm;
  flex-wrap: wrap;

  @media (max-width: 767px) {
    justify-content: center;
  }
}

.movie-poster {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 360px;
  height: 552px;
  border-radius: $border-radius-md;
  background: linear-gradient(180deg, $black-base 0%, $dark-gray-translucent 100%),
              linear-gradient(90deg, $blue-translucent 0%, $purple-translucent 100%);
  box-shadow: $shadow-glow;

  @media (max-width: 767px) {
    order: 0;
    width: 338px;
    height: 234px;
  }
}

.poster-placeholder {
  span {
    font-family: $font-family;
    font-weight: $font-weight-regular;
    font-size: $font-size-lg;
    color: $translucent-white-color;
  }
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.7);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1000;
}

.modal-content {
  position: relative;
  background: $dark-gray-alt-color;
  border-radius: $border-radius-md;
  padding: $spacing-md;
  max-width: 800px;
  width: 90%;

  @media (max-width: 767px) {
    width: 70%;
  }
}

.modal-close {
  position: absolute;
  top: -30px;
  right: -35px;
  background: $white-color;
  border-radius: 50%;
  border: none;
  color: $dark-gray-alt-color;
  font-size: $font-size-base;
  cursor: pointer;
  padding: 4px 8px;
  transition: $transition-bg;

  &:hover {
    color: $red-error-color;
  }
}

.modal-video {
  position: relative;
  padding-bottom: 56.25%;
  height: 0;
  overflow: hidden;
}

.modal-video iframe {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
}

.favorite-active {
  svg {
    fill: $red-error-color;
  }
}

.trailer-button {
  @media (max-width: 767px) {
    max-width: 100%;
    min-width: 70%;
  }
}

.movie-meta {
  @media (max-width: 767px) {
    margin-bottom: $spacing-sm;
  }
}
</style>