<template>
  <Transition name="appear" appear>
    <div class="home-page">
      <AppHeader />
      <main class="main-content">
        <MovieCard />
        <TopMovies />
      </main>
      <AppFooter />
    </div>
  </Transition>
</template>

<script setup lang="ts">
import AppHeader from '@/components/AppHeader.vue';
import MovieCard from '@/components/RandomMovieCard.vue';
import TopMovies from '@/components/TopMovies.vue';
import AppFooter from '@/components/AppFooter.vue';
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.home-page {
  position: relative;
  width: 100%;
  min-height: 100vh; /* Обеспечивает видимость анимации */
  overflow: hidden; /* Предотвращает выход контента */
}

.main-content {
  padding: 0 $spacing-xxxl;
  
  @media (max-width: 767px) {
    padding: 0 $spacing-sm;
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