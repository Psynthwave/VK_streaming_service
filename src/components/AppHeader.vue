<template>
  <header class="app-header">
    <div class="header-container">
      <template v-if="!isSearchOpen">
        <router-link to="/" class="logo-wrapper">
          <img class="logo" src="@/assets/img/logo.png" alt="Лого" />
        </router-link>

        <nav class="main-menu">
          <router-link to="/" class="menu-link desktop-only">
            <MenuItem>Главная</MenuItem>
          </router-link>
          <router-link to="/genres" class="menu-link desktop-only">
            <MenuItem>Жанры</MenuItem>
          </router-link>
          <router-link to="/genres" class="menu-icon mobile-only" aria-label="Жанры">
            <GenresMobileIcon />
          </router-link>
        </nav>

        <div class="search-wrapper desktop-only" @focusin="showSearchResults" @focusout="hideSearchResults">
          <SearchIcon class="search-icon" />
          <input
            v-model="searchQuery"
            @input="handleSearchInput"
            class="search-input"
            type="text"
            placeholder="Поиск"
          />
          <div v-if="showResults" class="search-results">
            <div v-if="isLoading" class="search-status">Поиск...</div>
            <div v-else-if="searchError" class="search-status error">{{ searchError }}</div>
            <div v-else-if="searchResults.length === 0 && searchQuery.length >= 2" class="search-status">
              Ничего не найдено
            </div>
            <template v-else>
              <router-link
                v-for="movie in searchResults"
                :key="movie.id"
                :to="{ name: 'movie', params: { id: movie.id } }"
                class="search-result-item"
              >
                <div class="search-content">
                  <MoviePoster
                    :posterUrl="movie.posterUrl"
                    :alt="movie.title"
                    :placeholderText="movie.title"
                    class="search-poster"
                  />
                  <div class="search-info">
                    <MovieMeta
                      :tmdbRating="movie.tmdbRating"
                      :releaseYear="movie.releaseYear"
                      :genres="movie.genres"
                      :runtime="movie.runtime"
                      firstGenreOnly
                    />
                    <div class="search-title">{{ movie.title }}</div>
                  </div>
                </div>
              </router-link>
            </template>
          </div>
        </div>

        <button class="search-icon-button mobile-only" @click="toggleSearch" aria-label="Открыть поиск">
          <MobileSearchIcon />
        </button>

        <template v-if="!authStore.isAuthenticated">
          <MenuItem class="login-button desktop-only" @click="openLoginModal">Войти</MenuItem>
          <button class="profile-icon mobile-only" @click="openLoginModal" aria-label="Войти">
            <PersonIconLight />
          </button>
        </template>
        <template v-else>
          <router-link v-if="authStore.user" to="/profile" class="profile-link desktop-only">
            <MenuItem class="profile-button">{{ authStore.user.surname }}</MenuItem>
          </router-link>
          <router-link v-if="authStore.user" to="/profile" class="profile-icon mobile-only" aria-label="Профиль">
            <PersonIconLight />
          </router-link>
          <div v-else-if="authStore.isAuthenticated && !authStore.user" class="loading-state">
            Загрузка...
          </div>
          <div v-else class="error-state">Ошибка загрузки пользователя</div>
        </template>
      </template>

      <div v-else class="search-wrapper mobile-only" @focusin="showSearchResults" @focusout="hideSearchResults">
        <SearchIcon class="search-icon" />
        <input
          v-model="searchQuery"
          @input="handleSearchInput"
          class="search-input"
          type="text"
          placeholder="Поиск"
          ref="searchInput"
        />
        <button class="search-close-button" @click="toggleSearch" aria-label="Закрыть поиск">
          <CloseIcon />
        </button>
        <div v-if="showResults" class="search-results">
          <div v-if="isLoading" class="search-status">Поиск...</div>
          <div v-else-if="searchError" class="search-status error">{{ searchError }}</div>
          <div v-else-if="searchResults.length === 0 && searchQuery.length >= 2" class="search-status">
            Ничего не найдено
          </div>
          <template v-else>
            <router-link
              v-for="movie in searchResults"
              :key="movie.id"
              :to="{ name: 'movie', params: { id: movie.id } }"
              class="search-result-item"
            >
              <div class="search-content">
                <MoviePoster
                  :posterUrl="movie.posterUrl"
                  :alt="movie.title"
                  :placeholderText="movie.title"
                  class="search-poster"
                />
                <div class="search-info">
                  <MovieMeta
                    :tmdbRating="movie.tmdbRating"
                    :releaseYear="movie.releaseYear"
                    :genres="movie.genres"
                    :runtime="movie.runtime"
                    firstGenreOnly
                  />
                  <div class="search-title">{{ movie.title }}</div>
                </div>
              </div>
            </router-link>
          </template>
        </div>
      </div>

      <LoginModal :isOpen="isLoginModalOpen" @close="closeLoginModal" />
    </div>
  </header>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, nextTick } from 'vue';
import { useSearchMovies } from '@/composables/useSearchMovies';
import { useAuthStore } from '@/stores/auth';
import MenuItem from '@/components/ui/MenuItem.vue';
import SearchIcon from '@/components/icons/SearchIcon.vue';
import MobileSearchIcon from '@/components/icons/MobileSearchIcon.vue';
import GenresMobileIcon from '@/components/icons/GenresMobileIcon.vue';
import PersonIconLight from '@/components/icons/PersonIconLight.vue';
import CloseIcon from '@/components/icons/CloseIcon.vue';
import MoviePoster from '@/components/MoviePoster.vue';
import MovieMeta from '@/components/MovieMeta.vue';
import LoginModal from '@/components/LoginModal.vue';
import { useErrorStore } from '@/stores/error';

const authStore = useAuthStore();
const errorStore = useErrorStore();
const {
  searchQuery,
  searchResults,
  isLoading,
  searchError,
  showResults,
  handleSearchInput,
  showSearchResults,
  hideSearchResults,
} = useSearchMovies();

const isLoginModalOpen = ref(false);
const isSearchOpen = ref(false);
const searchInput = ref<HTMLInputElement | null>(null);

const openLoginModal = () => {
  isLoginModalOpen.value = true;
};

const closeLoginModal = () => {
  isLoginModalOpen.value = false;
};

const toggleSearch = () => {
  isSearchOpen.value = !isSearchOpen.value;
  if (isSearchOpen.value) {
    nextTick(() => {
      if (searchInput.value) {
        searchInput.value.focus();
      }
    });
  } else {
    searchQuery.value = '';
    hideSearchResults();
  }
};

const handleOpenLoginModal = () => {
  console.log('AppHeader: Получено событие open-login-modal');
  openLoginModal();
};

onMounted(() => {
  window.addEventListener('open-login-modal', handleOpenLoginModal);
  window.addEventListener('session-expired', () => {
    console.log('AppHeader: Получено событие истечения сессии');
    openLoginModal();
    errorStore.setError({
      message: 'Сессия истекла. Пожалуйста, войдите снова.',
      retry: () => {
        openLoginModal();
      },
    });
  });
});

onUnmounted(() => {
  window.removeEventListener('open-login-modal', handleOpenLoginModal);
  window.removeEventListener('session-expired', () => {});
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app-header {
  padding: 0 $spacing-xxxl;
  margin-bottom: $spacing-xl;

  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
    margin-bottom: $spacing-sm;
  }
}

.header-container {
  display: flex;
  align-items: center;
  justify-content: space-between;

  @media (max-width: 767px) {
    gap: $spacing-xs;
  }
}

.logo-wrapper {
  margin-right: $spacing-lg;

  @media (max-width: 767px) {
    margin-left: 0;
    margin-right: auto;
  }
}

.logo {
  height: 29px;
  width: auto;

  &:hover {
    cursor: pointer;
  }
}

.main-menu {
  display: flex;
  align-items: center;
  gap: $spacing-lg;

  @media (max-width: 767px) {
    gap: $spacing-xs;
  }
}

.menu-link {
  text-decoration: none;
}

.menu-icon {
  padding: $spacing-xs;
}

.search-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  margin: auto;
  padding: 0 $spacing-md;
  border-radius: $border-radius-small;
  width: 623px;
  height: 48px;
  background-color: $dark-gray-alt-color;

  @media (max-width: 767px) {
    display: none;
    width: 100%;
    height: 37px;
    margin: 0;
  }
}

.search-icon-button {
  display: none;

  @media (max-width: 767px) {
    display: flex;
    align-items: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: $spacing-xs;
  }
}

.search-close-button {
  display: none;

  @media (max-width: 767px) {
    display: flex;
    align-items: center;
    background: none;
    border: none;
    cursor: pointer;
    padding: $spacing-xs;
  }
}

.search-icon {
  margin-right: $spacing-sm;

  @media (max-width: 767px) {
    margin-right: $spacing-xs;
    width: 16px;
    height: 16px;
  }
}

.search-input {
  width: 100%;
  color: $translucent-white-color-50;
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  background-color: transparent;
  border: none;
  outline: none;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}

.search-input::placeholder {
  color: $translucent-white-color-50;
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}

.search-results {
  position: absolute;
  top: 110%;
  left: 0;
  right: 0;
  background-color: $dark-gray-alt-color;
  border-radius: $border-radius-small;
  z-index: 100;
  max-height: 405px;
  overflow-y: auto;
  box-shadow: $shadow-base;
  scrollbar-width: thin;
  scrollbar-color: $translucent-white-color-50 $dark-gray-alt-color;

  @media (max-width: 767px) {
    top: 100%;
    max-height: calc(100vh - 80px);
  }
}

.search-result-item {
  display: block;
  padding: $spacing-sm $spacing-md;
  text-decoration: none;
  transition: $transition-bg;

  &:hover {
    background-color: $gray-hover-color;
  }

  & + & {
    border-top: $border-width-base solid $translucent-white-color-10;
  }
}

.search-content {
  display: flex;
  align-items: center;
  gap: $spacing-sm;

  @media (max-width: 767px) {
    gap: $spacing-xs;
  }
}

.search-poster {
  width: 40px;
  height: 52px;

  @media (max-width: 767px) {
    width: 32px;
    height: 42px;
  }
}

.search-info {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.search-title {
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  color: $white-color;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}

.search-status {
  padding: $spacing-sm $spacing-md;
  color: $translucent-white-color-80;
  font-family: $font-family;
  font-size: $font-size-base;
  text-align: center;

  &.error {
    color: $red-error-color;
  }

  @media (max-width: 767px) {
    font-size: $font-size-sm;
    padding: $spacing-xs $spacing-sm;
  }
}

.desktop-only {
  @media (max-width: 767px) {
    display: none;
  }
}

.mobile-only {
  display: none;

  @media (max-width: 767px) {
    display: flex;
    align-items: center;
  }
}

.profile-icon {
  background: none;
  border: none;
  cursor: pointer;
  padding: $spacing-xs;
}

.login-button,
.profile-button {
  margin-right: $spacing-md;
  cursor: pointer;
}

.profile-link {
  text-decoration: none;
}

.error-state {
  color: $red-error-color;
  font-family: $font-family;
  font-size: $font-size-base;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}

.loading-state {
  color: $translucent-white-color-80;
  font-family: $font-family;
  font-size: $font-size-base;

  @media (max-width: 767px) {
    font-size: $font-size-sm;
  }
}
</style>
