<template>
  <button class="social-button" @click="$emit('click')">
    <slot></slot>
  </button>
</template>

<script setup lang="ts">
defineEmits(['click']);
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.social-button {
  width: 36px;
  height: 36px;
  border-radius: $border-radius-small;
  border: $border-width-base solid $translucent-white-color-80;
  cursor: pointer;
  outline: none;
  background: transparent;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: $transition-base;

  &:hover {
    background: $blue-hover-color;
    border-color: $blue-hover-color;

    svg {
      color: $white-color;
    }
  }

  &:active {
    transform: scale(0.96);
  }
}
</style>
