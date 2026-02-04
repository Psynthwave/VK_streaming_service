<template>
  <div class="movie-poster">
    <img
      v-if="posterUrl"
      :src="posterUrl"
      :alt="alt"
      class="poster-image"
      loading="lazy"
    />
    <div v-else class="poster-placeholder">
      <span>{{ placeholderText || 'No poster' }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  posterUrl?: string;
  alt: string;
  placeholderText?: string;
}>();
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.movie-poster {
  position: relative;
  border-radius: $border-radius-rating;
  height: 326px;
  overflow: hidden;
}

.poster-image {
  display: block;
  width: 100%;
  object-fit: cover;
}

.poster-placeholder {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: $white-color;
  font-family: $font-family;
  font-weight: $font-weight-bold;
  font-size: $font-size-base;
  text-align: center;
  width: 80%;
  word-break: break-word;
}
</style>