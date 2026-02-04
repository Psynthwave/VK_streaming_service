<template>
  <footer class="app-footer">
    <div class="social-buttons">
      <SocialButton
        v-for="social in socialLinks"
        :key="social.name"
        @click="openLink(social.url)"
      >
        <component :is="social.icon" />
      </SocialButton>
    </div>
  </footer>
</template>

<script setup lang="ts">
import SocialButton from './ui/SocialButton.vue';
import TelegramIcon from './icons/TelegramIcon.vue';
import VkIcon from './icons/VKIcon.vue';
import YoutubeIcon from './icons/YoutubeIcon.vue';
import OKIcon from './icons/OKIcon.vue';
import { shallowRef } from 'vue';

interface SocialLink {
  name: string;
  url: string;
  icon: object;
}

const socialLinks = shallowRef<SocialLink[]>([
  {
    name: 'VK',
    url: 'https://vk.com/',
    icon: VkIcon,
  },
  {
    name: 'YouTube',
    url: 'https://youtube.com/',
    icon: YoutubeIcon,
  },
  {
    name: 'OK',
    url: 'https://ok.ru/',
    icon: OKIcon,
  },
  {
    name: 'Telegram',
    url: 'https://t.me/',
    icon: TelegramIcon,
  },
]);

const openLink = (url: string) => {
  window.open(url, '_blank');
};
</script>

<style lang="scss" scoped>
@use '@/styles/variables' as *;

.app-footer {
  padding: $spacing-lg $spacing-xxxl;
  display: flex;
  justify-content: flex-end;

  @media (max-width: 767px) {
    padding: $spacing-base $spacing-sm;
    justify-content: flex-start;
  }
}

.social-buttons {
  display: flex;
  gap: $spacing-base;
}
</style>
