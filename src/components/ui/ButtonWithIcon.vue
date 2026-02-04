<template>
  <button class="button-with-icon">
    <slot></slot>
  </button>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.button-with-icon {
  padding: $spacing-md 22px;
  border: $border-width-base solid $translucent-black-border;
  border-radius: $border-radius-button;
  cursor: pointer;
  outline: none;
  background: $dark-gray-color;
  transition: $transition-base;

  &:hover {
    background: $blue-hover-color;
  }

  &:active {
    transform: scale(0.96);
  }
}
</style>
