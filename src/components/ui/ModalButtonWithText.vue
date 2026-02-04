<template>
  <button :type="type" :disabled="disabled" class="modal-button-with-text">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineProps<{
  type?: 'button' | 'reset' | 'submit';
  disabled?: boolean;
}>();
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.modal-button-with-text {
  background: $blue-hover-color;
  border-radius: $border-radius-button;
  padding: 16px 48px;
  width: 340px;
  height: 56px;
  border: none;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-sm;
  color: $white-color;
  cursor: pointer;
  transition: $transition-base;
  box-sizing: border-box;

  &:hover {
    background: $gray-blue-focus-color;
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  &:active {
    transform: scale(0.96);
  }
}
</style>