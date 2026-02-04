<template>
  <div v-if="errorStore.error" class="error-notification" :class="{ 'info-notification': errorStore.error.type === 'info' }">
    <div class="error-message">{{ errorStore.error.message }}</div>
    <ButtonWithText v-if="errorStore.error.type === 'error' && errorStore.error.retry" @click="errorStore.retry">
      Попробовать снова
    </ButtonWithText>
  </div>
</template>

<script setup lang="ts">
import ButtonWithText from './ui/ButtonWithText.vue';
import { useErrorStore } from '@/stores/error';

const errorStore = useErrorStore();
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.error-notification {
  position: fixed;
  top: 20px;
  left: 50%;
  transform: translateX(-50%);
  background: $red-error-color;
  color: $white-color;
  padding: $spacing-md;
  border-radius: $border-radius-md;
  box-shadow: $shadow-base;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: $spacing-lg;
  z-index: 2000;
  max-width: 1000px;
  width: 90%;
}

.error-message {
  font-family: $font-family;
  font-size: $font-size-base;
  font-weight: $font-weight-regular;
}

.info-notification {
  /* Стили для информационных сообщений */
  background-color: #d4edda;
  color: #155724;
}
</style>
