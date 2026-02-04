<template>
  <button class="menu-item">
    <slot></slot>
  </button>
</template>

<script setup lang="ts"></script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.menu-item {
  padding: 8px 0;
  font-family: $font-family;
  font-weight: $font-weight-regular;
  font-size: $font-size-base;
  color: $white-color;
  background: transparent;
  border: none;
  cursor: pointer;

  &:hover {
    border-bottom: 1.5px solid $purple-accent-color;
  }

  &:active {
    transform: scale(0.96);
  }
}
</style>
