<template>
  <div class="loading-spinner">
    <div class="spinner"></div>
    <span class="spinner-text">Загрузка...</span>
  </div>
</template>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.loading-spinner {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: $spacing-sm;
  color: $translucent-white-color;
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  padding: $spacing-xl;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid $translucent-white-color-50;
  border-top: 4px solid $white-color;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}
</style>