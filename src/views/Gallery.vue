<script setup>
import { ref } from 'vue'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'
import rawArt from '../data/art.yaml?raw'

const { t } = useI18n()
const artItems = yaml.parse(rawArt)

const activeImage = ref(null)

const openLightbox = (item) => {
  activeImage.value = item
  if (typeof document !== 'undefined') {
    document.body.style.overflow = 'hidden'
  }
}

const closeLightbox = () => {
  activeImage.value = null
  if (typeof document !== 'undefined') {
    document.body.style.overflow = ''
  }
}
</script>

<template>
  <div class="container">
    <h1>{{ t('gallery.title') }}</h1>
    <p>{{ t('gallery.subtitle') }}</p>
    <br />
    <div class="fursona-info-section">
      <h2>{{ t('gallery.fursonaTitle') }}</h2>
      <div class="fursona-info-grid">
        <div class="fursona-info-item">
          <span class="fursona-label">Name</span>
          <span class="fursona-value">Ray Sollium</span>
        </div>
        <div class="fursona-info-item">
          <span class="fursona-label">Age</span>
          <span class="fursona-value">16</span>
        </div>
        <div class="fursona-info-item">
          <span class="fursona-label">Body Type</span>
          <span class="fursona-value">Anthro</span>
        </div>
        <div class="fursona-info-item">
          <span class="fursona-label">Species</span>
          <span class="fursona-value">Mobian Fox</span>
        </div>
        <div class="fursona-info-item">
          <span class="fursona-label">Gender</span>
          <span class="fursona-value">Male</span>
        </div>
        <div class="fursona-info-item">
          <span class="fursona-label">Tails</span>
          <span class="fursona-value">3</span>
        </div>
      </div>
    </div>

    <div class="refsheet-section">
      <div class="refsheet-header">
        <h2>{{ t('gallery.refSheet') }}</h2>
        <p class="refsheet-credit">{{ t('gallery.refSheetBy') }} <a href="https://yourpalaxl.github.io" target="_blank" rel="noopener noreferrer">Axl Woodland</a></p>
      </div>
      <img src="/img/fursona/refsheet.png" alt="Ray Sollium Reference Sheet" class="refsheet-image" />
    </div>

    <div class="artist-rules-section">
      <h2>{{ t('gallery.artistRulesTitle') }}</h2>
      <div class="artist-rules-grid">
        <div class="artist-rules-column artist-rules-dos">
          <h3>{{ t('gallery.dosTitle') }}</h3>
          <div class="artist-rules-items">
            <div class="artist-rule-item do">
              <i class="fa-solid fa-check"></i>
              <span>{{ t('gallery.dosItem1') }}</span>
            </div>
            <div class="artist-rule-item do">
              <i class="fa-solid fa-check"></i>
              <span>{{ t('gallery.dosItem2') }}</span>
            </div>
            <div class="artist-rule-item do">
              <i class="fa-solid fa-check"></i>
              <span>{{ t('gallery.dosItem3') }}</span>
            </div>
          </div>
        </div>

        <div class="artist-rules-column artist-rules-donts">
          <h3>{{ t('gallery.dontsTitle') }}</h3>
          <div class="artist-rules-items">
            <div class="artist-rule-item dont">
              <i class="fa-solid fa-ban"></i>
              <span>{{ t('gallery.dontItem1') }}</span>
            </div>
            <div class="artist-rule-item dont">
              <i class="fa-solid fa-ban"></i>
              <span>{{ t('gallery.dontItem2') }}</span>
            </div>
            <div class="artist-rule-item dont">
              <i class="fa-solid fa-ban"></i>
              <span>{{ t('gallery.dontItem3') }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="gallery-grid">
      <div
        v-for="(item, index) in artItems"
        :key="index"
        class="gallery-card"
        @click="openLightbox(item)"
      >
        <div class="gallery-thumb-wrapper">
          <img
            :src="item.image"
            :alt="item.title"
            class="gallery-thumb"
            :style="{ objectPosition: item.position || 'center' }"
            loading="lazy"
          />
        </div>
        <div class="gallery-info">
          <h3 class="gallery-title">{{ item.title }}</h3>
          <p class="gallery-author">{{ t('gallery.artist') }} {{ item.artist }}</p>
        </div>
      </div>
    </div>

    <!-- Lightbox Modal -->
    <div
      v-if="activeImage"
      class="lightbox"
      @click="closeLightbox"
      @keydown.esc="closeLightbox"
      tabindex="0"
    >
      <button class="lightbox-close" @click.stop="closeLightbox">&times;</button>
      <div class="lightbox-content" @click.stop>
        <img :src="activeImage.image" :alt="activeImage.title" class="lightbox-img" />
      </div>
      <div class="lightbox-caption" @click.stop>
        <h3>{{ activeImage.title }}</h3>
        <p>
          {{ t('gallery.artist') }}
          <a
            v-if="activeImage.artistUrl"
            :href="activeImage.artistUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ activeImage.artist }}
          </a>
          <span v-else>{{ activeImage.artist }}</span>
          <span v-if="activeImage.date"> ({{ activeImage.date }})</span>
        </p>
      </div>
    </div>
  </div>
</template>
