<script setup>
import { ref, computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()

const accounts = [
  // Websites
  { label: 'Website', value: 'raysollium99.com', url: 'https://raysollium99.com', icon: 'fa-solid fa-circle-user', type: 'websites', order: 1, important: true },
  { label: 'Network', value: 'sollium.net', url: 'https://sollium.net', icon: 'fa-solid fa-globe', type: 'websites', order: 2, important: true },
  { label: 'Cave', value: 'cave.sollium.net', url: 'https://cave.sollium.net', icon: 'fa-solid fa-comment', type: 'websites', order: 3, important: true },
  { label: 'Forever', value: 'forever.sollium.net', url: 'https://forever.sollium.net', icon: 'fa-solid fa-clock', type: 'websites', order: 4 },
  { label: 'Downloads', value: 'dl.sollium.net', url: 'https://dl.sollium.net', icon: 'fa-solid fa-download', type: 'websites', order: 5 },
  { label: 'ITA Cloud', value: 'itacloud.com.br', url: 'https://itacloud.com.br', icon: 'fa-solid fa-cloud', type: 'websites', order: 6 },
  { label: 'VectorDrive', value: 'vectordrive.sollium.net', url: 'https://vectordrive.sollium.net', icon: 'fa-solid fa-gamepad', type: 'websites', order: 7 },
  { label: 'AndroLomiri', value: 'androlomiri.sollium.net', url: 'https://androlomiri.sollium.net', icon: 'fa-solid fa-mobile-screen', type: 'websites', order: 8 },
  { label: 'OpenVelocity', value: 'openvelocity.sollium.net', url: 'https://openvelocity.sollium.net', icon: 'fa-solid fa-bolt-lightning', type: 'websites', order: 9 },
  { label: 'OpenFlashCenter', value: 'openflashcenter.sollium.net', url: 'https://openflashcenter.sollium.net', icon: 'fa-solid fa-atom-simple', type: 'websites', order: 10 },

  // Telegram
  { label: 'Telegram (User)', value: '@RaySollium99', url: 'https://telegram.me/RaySollium99', icon: 'fa-brands fa-telegram', type: 'telegram', order: 4, important: true },
  { label: 'Telegram (Post)', value: '@SolliumPost', url: 'https://telegram.me/SolliumPost', icon: 'fa-solid fa-paper-plane', type: 'telegram', order: 5, important: true },
  { label: 'Telegram (Network)', value: '@SolliumNET', url: 'https://telegram.me/SolliumNET', icon: 'fa-solid fa-circle-nodes', type: 'telegram', order: 6, important: true },
  
  // Chat & Messaging
  { label: 'Discord', value: '@raysollium99', url: 'https://discord.com/users/1117836013289603203', icon: 'fa-brands fa-discord', type: 'messaging', order: 7, important: true },
  { label: 'Fluxer', value: '@raysollium99', url: 'https://web.fluxer.app/users/1475181817439727868', icon: 'fa-solid fa-fire', type: 'messaging', order: 8 },
  { label: 'Matrix', value: '@raysollium99:matrix.org', url: 'https://matrix.to/#/@raysollium99:matrix.org', icon: 'fa-solid fa-box', type: 'messaging', order: 9 },
  { label: 'Signal', value: '@raysollium.99', url: 'https://signal.me/#eu/U8g57DFuVfsDnVnYQOTotC7ctXMXuxgi_55vRA6IjgGbuVriFH9Fy44yrHpGKfBx', icon: 'fa-solid fa-comment-sms', type: 'messaging', order: 10 },
  { label: 'Email', value: 'me@raysollium99.com', url: 'mailto:me@raysollium99.com', icon: 'fa-solid fa-envelope', type: 'messaging', order: 11, important: true },
  
  // Socials
  { label: 'Bluesky', value: '@raysollium99.com', url: 'https://bsky.app/profile/raysollium99.com', icon: 'fa-brands fa-bluesky', type: 'socials', order: 12 },
  { label: 'Fediverse', value: 'raysollium99@mastodon.social', url: 'https://mastodon.social/@raysollium99', icon: 'fa-brands fa-mastodon', type: 'socials', order: 13 },
  { label: 'Instagram', value: '@raysollium99', url: 'https://instagram.com/raysollium99', icon: 'fa-brands fa-instagram', type: 'socials', order: 14 },
  { label: 'Xitter', value: '@RaySollium99', url: 'https://x.com/raysollium99', icon: 'fa-brands fa-x-twitter', type: 'socials', order: 15 },
  
  // Media & Gaming
  { label: 'YouTube (Main)', value: 'RaySollium99', url: 'https://youtube.com/@RaySollium99', icon: 'fa-brands fa-youtube', type: 'media', order: 16, important: true },
  { label: 'YouTube (Second)', value: 'SolliumTWO', url: 'https://youtube.com/@SolliumTWO', icon: 'fa-brands fa-youtube', type: 'media', order: 17 },
  { label: 'GitHub', value: '@RaySollium99', url: 'https://github.com/RaySollium99', icon: 'fa-brands fa-github', type: 'media', order: 18, important: true },
  { label: 'Steam', value: 'RaySollium99', url: 'https://steamcommunity.com/id/RaySollium99/', icon: 'fa-brands fa-steam', type: 'media', order: 19 },
  { label: 'LastFM', value: 'RaySollium99', url: 'https://www.last.fm/user/RaySollium99', icon: 'fa-brands fa-lastfm', type: 'media', order: 20 }
]

const activeFilter = ref('important')

const accountTypes = ['important', 'websites', 'telegram', 'messaging', 'socials', 'media']

const filteredAccounts = computed(() => {
  let filtered = activeFilter.value === 'important'
    ? accounts.filter(a => a.important)
    : accounts.filter(a => a.type === activeFilter.value)
  return filtered.sort((a, b) => a.order - b.order)
})

const setFilter = (type) => {
  activeFilter.value = type
}
</script>

<template>
  <div class="container">
    <h1>{{ t('contact.title') }}</h1>
    
    <div class="contact-warning">
      <i class="fa-solid fa-triangle-exclamation contact-warning-icon"></i>
      <p>{{ t('contact.warning') }}</p>
    </div>
    
    <h2>{{ t('contact.accountsTitle') }}</h2>

    <div class="contact-filters">
      <button
        v-for="type in accountTypes"
        :key="type"
        :class="{ active: activeFilter === type }"
        @click="setFilter(type)"
      >
        {{ t('contact.filter' + type.charAt(0).toUpperCase() + type.slice(1)) }}
      </button>
    </div>
    
    <div class="contact-grid">
      <a 
        v-for="account in filteredAccounts" 
        :key="account.label" 
        :href="account.url" 
        target="_blank" 
        rel="noopener noreferrer" 
        class="contact-card"
      >
        <div class="contact-icon">
          <i :class="account.icon"></i>
        </div>
        <div class="contact-details">
          <span class="contact-label">{{ account.label }}</span>
          <span class="contact-value">{{ account.value }}</span>
        </div>
      </a>
    </div>
  </div>
</template>
