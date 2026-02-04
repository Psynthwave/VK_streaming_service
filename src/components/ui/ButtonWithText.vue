<template>
  <button class="button-with-text">
    <slot></slot>
  </button>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.button-with-text {
  padding: $spacing-md 48px;
  border: $border-width-base solid $translucent-black-border;
  border-radius: $border-radius-button;
  cursor: pointer;
  outline: none;
  background: $dark-gray-alt-color;
  color: $white-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-sm;
  line-height: $line-height-base;
  transition: $transition-base;

  &:hover {
    background: $blue-hover-color;
  }

  &:active {
    transform: scale(0.96);
  }
}
</style>
