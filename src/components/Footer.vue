<script setup>
import { computed } from 'vue'
import { useI18n } from '../composables/useI18n'

const { t } = useI18n()
const currentYear = computed(() => new Date().getFullYear())
</script>

<template>
  <footer>
    <div class="footer-content">
      <p class="footer-copy">
        {{ t('footer.copyleft', { year: currentYear }) }}
      </p>
      <a href="https://itacloud.com.br" target="_blank" rel="noopener noreferrer">
        <img src="/img/poweredby-itacloud.svg" alt="Powered by ITA Cloud" class="poweredby-itacloud" />
      </a>
    </div>
  </footer>
</template>
