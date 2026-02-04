<template>
  <span @click="handleClick" class="modal-menu-item">
    <slot></slot>
  </span>
</template>

<script setup lang="ts">
const emit = defineEmits(['click']);

const handleClick = (e: Event) => {
  emit('click');
};
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.modal-menu-item {
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-sm;
  line-height: $line-height-base;
  color: $black-base;
  cursor: pointer;

  &:hover {
    text-decoration: underline;
  }
}
</style>