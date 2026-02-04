<template>
  <div class="app">
    <ErrorNotification />
    <RouterView v-slot="{ Component }">
      <div class="page-wrapper">
        <component :is="Component" />
      </div>
    </RouterView>
  </div>
</template>

<script setup lang="ts">
import { RouterView } from 'vue-router';
import ErrorNotification from '@/components/ErrorNotification.vue';
import { useAuthStore } from '@/stores/auth';
import { useErrorStore } from '@/stores/error';
import { ref, onMounted, onUnmounted } from 'vue';

const authStore = useAuthStore();
const errorStore = useErrorStore();
const isCheckingSession = ref(true);

authStore.checkSession().finally(() => {
  isCheckingSession.value = false;
});

const handleOffline = () => {
  errorStore.setError({
    message: 'Соединение прервано',
    type: 'error',
  });
};

const handleOnline = () => {
  errorStore.setError({
    message: 'Соединение восстановлено',
    type: 'info',
  });
  setTimeout(() => {
    errorStore.clearError();
  }, 5000);
};

onMounted(() => {
  window.addEventListener('offline', handleOffline);
  window.addEventListener('online', handleOnline);
  if (!navigator.onLine) {
    handleOffline();
  }
});

onUnmounted(() => {
  window.removeEventListener('offline', handleOffline);
  window.removeEventListener('online', handleOnline);
});
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app {
  padding: $spacing-base 0;
  max-width: $max-width-container;
  margin: 0 auto;
}

.page-wrapper {
  position: relative;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
}
</style>