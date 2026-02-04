<template>
  <div class="error-message">
    <span>{{ message }}</span>
    <ButtonWithText @click="$emit('retry')">Повторить</ButtonWithText>
  </div>
</template>

<script setup lang="ts">
import ButtonWithText from './ButtonWithText.vue';

defineProps<{
  message: string;
}>();

defineEmits<{
  (e: 'retry'): void;
}>();
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.error-message {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: $spacing-md;
  padding: $spacing-md;
  color: $red-error-color;
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  text-align: center;
}
</style>