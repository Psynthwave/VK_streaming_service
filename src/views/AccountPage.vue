<template>
  <Transition name="appear" appear v-if="!loading">
    <div class="account-page">
      <AppHeader />
      <main class="main-content">
        <section class="account-section">
          <h1 class="account-title">Мой аккаунт</h1>
          <div class="tabs">
            <button
              class="tab"
              :class="{ active: activeTab === 'favorites' }"
              @click="activeTab = 'favorites'"
            >
              <HeartIcon class="tab-icon" />
              Избранные фильмы
            </button>
            <button
              class="tab"
              :class="{ active: activeTab === 'settings' }"
              @click="activeTab = 'settings'"
            >
              <PersonIconLight class="tab-icon" />
              Настройка аккаунта
            </button>
          </div>
          <div class="tab-content">
            <div v-if="activeTab === 'favorites'" class="favorites-tab">
              <div v-if="favoriteMovies.length" class="favorites-grid">
                <div
                  v-for="movie in favoriteMovies"
                  :key="movie.id"
                  class="favorites-item"
                  :title="`${movie.title} (${movie.releaseYear})`"
                  @click="navigateToMovie(router, movie.id.toString())"
                >
                  <MoviePoster
                    :posterUrl="movie.posterUrl"
                    :alt="movie.title"
                    :placeholderText="movie.title"
                  />
                  <button
                    class="remove-favorite"
                    @click.stop="removeFavorite(movie.id.toString())"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <p v-else class="no-favorites">Нет избранных фильмов</p>
            </div>
            <div v-if="activeTab === 'settings'" class="settings-tab">
              <div v-if="!authStore.user" class="settings-message">
                Загрузка данных...
              </div>
              <div v-else class="settings-info">
                <div class="info-item">
                  <span class="info-label">Email:</span>
                  <span class="info-value">{{ authStore.user.email }}</span>
                </div>
                <div v-if="authStore.user.name" class="info-item">
                  <span class="info-label">Имя:</span>
                  <span class="info-value">{{ authStore.user.name }}</span>
                </div>
                <div class="info-item">
                  <span class="info-label">Фамилия:</span>
                  <span class="info-value">{{ authStore.user.surname }}</span>
                </div>
                <ModalButtonWithText @click="handleLogout">
                  Выйти из аккаунта
                </ModalButtonWithText>
              </div>
            </div>
          </div>
        </section>
      </main>
      <AppFooter />
    </div>
  </Transition>
  <LoadingSpinner v-else />
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { useAuthStore } from '@/stores/auth';
import { useMovies } from '@/composables/useMovies';
import { navigateToMovie } from '@/utils/navigation';
import AppHeader from '@/components/AppHeader.vue';
import AppFooter from '@/components/AppFooter.vue';
import HeartIcon from '@/components/icons/HeartIcon.vue';
import PersonIconLight from '@/components/icons/PersonIconLight.vue';
import MoviePoster from '@/components/MoviePoster.vue';
import LoadingSpinner from '@/components/ui/LoadingSpinner.vue';
import ModalButtonWithText from '@/components/ui/ModalButtonWithText.vue';
import type { Movie } from '@/types';
import { useErrorStore } from '@/stores/error';

const router = useRouter();
const authStore = useAuthStore();
const errorStore = useErrorStore();
const { fetchMovieById } = useMovies();
const activeTab = ref<'favorites' | 'settings'>('favorites');
const favoriteMovies = ref<Movie[]>([]);
const loading = ref(false);

const fetchFavoriteMovies = async () => {
  if (!authStore.isAuthenticated || !authStore.user?.favorites?.length) {
    console.log('AccountPage: Нет избранных фильмов или пользователь не аутентифицирован, пропускаем загрузку');
    favoriteMovies.value = [];
    return;
  }

  try {
    console.log('AccountPage: Загрузка избранных фильмов...');
    loading.value = true;
    const moviePromises = authStore.user.favorites.map(async (movieId) => {
      try {
        return await fetchMovieById(movieId);
      } catch (error) {
        errorStore.setError({
          message: `Ошибка загрузки фильма с ID ${movieId}`,
          retry: () => fetchMovieById(movieId),
        });
        return null;
      }
    });
    const movies = await Promise.all(moviePromises);
    favoriteMovies.value = movies.filter((movie): movie is Movie => movie !== null);
    console.log('AccountPage: Избранные фильмы загружены:', favoriteMovies.value);
  } catch (error) {
    favoriteMovies.value = [];
    errorStore.setError({
      message: 'Не удалось загрузить избранные фильмы',
      retry: fetchFavoriteMovies,
    });
  } finally {
    loading.value = false;
  }
};

const removeFavorite = async (movieId: string) => {
  try {
    console.log('AccountPage: Удаление фильма из избранного:', movieId);
    await authStore.removeFavorite(movieId);
    favoriteMovies.value = favoriteMovies.value.filter(
      (movie) => movie.id.toString() !== movieId
    );
    console.log('AccountPage: Фильм удалён из избранного:', movieId);
  } catch (error) {
    errorStore.setError({
      message: 'Не удалось удалить фильм из избранного',
      retry: () => removeFavorite(movieId),
    });
  }
};

const handleLogout = async () => {
  try {
    console.log('AccountPage: Выход из аккаунта...');
    await authStore.logoutUser();
    await router.push({ name: 'home' });
    console.log('AccountPage: Выход выполнен');
  } catch (error) {
    errorStore.setError({
      message: 'Не удалось выйти из аккаунта',
      retry: handleLogout,
    });
  }
};

// Проверка сессии при загрузке страницы
onMounted(async () => {
  console.log('AccountPage: Проверка сессии при монтировании');
  await new Promise((resolve) => setTimeout(resolve, 100)); // Задержка 100 мс для предотвращения гонки
  const isSessionValid = await authStore.checkSession();
  console.log('AccountPage: Результат проверки сессии:', isSessionValid);
  if (!isSessionValid) {
    console.log('AccountPage: Сессия недействительна, перенаправляем на главную');
    if (authStore.hasAttemptedLogin) {
      console.log('AccountPage: Отправляем событие истечения сессии');
      errorStore.setError({
        message: 'Сессия истекла, пожалуйста, войдите снова',
        type: 'error',
        retry: () => window.dispatchEvent(new CustomEvent('open-login-modal')),
      });
    }
    await router.push({ name: 'home' });
  } else {
    console.log('AccountPage: Сессия действительна, загружаем избранные фильмы');
    await fetchFavoriteMovies();
  }
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.account-page {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Обеспечивает видимость анимации */
  overflow: hidden; /* Предотвращает выход контента */
}

.main-content {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-xxxxl;

  @media (max-width: 767px) {
    margin-bottom: $spacing-lg;
    padding: 0 $spacing-sm;
  }
}

.account-section {
  color: $white-color;
}

.account-title {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-md;
  margin-bottom: $spacing-xxl;
  color: $white-color;

  @media (max-width: 767px) {
    font-size: $font-size-base;
  }
}

.tabs {
  display: flex;
  gap: $spacing-lg;
  margin-bottom: $spacing-lg;
}

.tab {
  position: relative;
  display: flex;
  align-items: center;
  background: none;
  border: none;
  padding: $spacing-sm 0;
  color: $translucent-white-color-50;
  font-family: $font-family;
  font-size: $font-size-base;
  font-weight: $font-weight-regular;
  cursor: pointer;
  transition: $transition-base;

  @media (max-width: 767px) {
    font-size: $font-size-xs;
  }

  &.active {
    color: $white-color;

    &::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      width: 100%;
      height: 2px;
      background-color: $purple-accent-color;
    }
  }

  &:hover {
    color: $white-color;
  }
}

.tab-icon {
  width: 16px;
  height: 16px;
  margin-right: $spacing-sm;
  fill: $translucent-white-color-50;

  .tab:hover &,
  .tab.active & {
    fill: $white-color;
  }
}

.favorites-tab,
.settings-tab {
  font-family: $font-family;
  font-size: $font-size-base;
  color: $translucent-white-color-80;
}

.favorites-grid {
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

.favorites-item {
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

.remove-favorite {
  position: absolute;
  top: 0;
  left: 175px;
  padding: 8px $spacing-base;
  border-radius: $border-radius-circle;
  background: $white-color;
  color: $dark-gray-alt-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
  border: none;
  cursor: pointer;
  transition: $transition-bg;
  z-index: 100;

  @media (max-width: 767px) {
    left: 75%;
  }

  &:hover {
    color: $red-error-color;
  }
}

.no-favorites {
  font-family: $font-family;
  font-size: $font-size-base;
  color: $translucent-white-color-80;
  text-align: center;
}

.settings-info {
  display: flex;
  flex-direction: column;
  gap: $spacing-md;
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
  width: 150px;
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

.settings-message {
  font-family: $font-family;
  font-size: $font-size-base;
  color: $translucent-white-color-80;
  text-align: center;
}

/* Стили для начальной анимации (fade) */
.appear-enter-active {
  transition: opacity 0.5s ease;
}

.appear-enter-from {
  opacity: 0;
}
</style>