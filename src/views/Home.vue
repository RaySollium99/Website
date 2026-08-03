<script setup>
import { computed } from 'vue'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'
import AboutEn from '../content/about.en.md'
import AboutPt from '../content/about.pt.md'
import rawHome from '../data/home.yaml?raw'

const { locale, t } = useI18n()

const homeData = computed(() => yaml.parse(rawHome))

const locRoute = (path) => {
  const prefix = locale.value === 'br' ? '/br' : '/en'
  return `${prefix}${path}`
}

const specialties = computed(() => {
  const lang = locale.value === 'br' ? 'br' : 'en'
  return homeData.value.specialties[lang] || homeData.value.specialties.en
})

const skillCategories = computed(() => {
  const lang = locale.value === 'br' ? 'br' : 'en'
  return homeData.value.skillCategories[lang] || homeData.value.skillCategories.en
})

const journey = computed(() => {
  const lang = locale.value === 'br' ? 'br' : 'en'
  return homeData.value.journey[lang] || homeData.value.journey.en
})

const quickInfo = computed(() => {
  const lang = locale.value === 'br' ? 'br' : 'en'
  return homeData.value.quickInfo[lang] || homeData.value.quickInfo.en
})
</script>

<template>
  <div class="container">
    <div class="hero-section">
      <img src="/img/raysollium99.png" alt="Ray Sollium Avatar" class="hero-avatar" />
      <h1 class="hero-title">RaySollium99</h1>
      <p class="hero-subtitle">Just a Mobian fool who is himself.</p>
      
      <div class="hero-actions">
        <router-link :to="locRoute('/blog')" class="btn btn-primary">
          {{ t('nav.blog') }}
        </router-link>
        <a href="https://cave.sollium.net" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          {{ t('nav.cave') }}
        </a>
        <router-link :to="locRoute('/contact')" class="btn btn-primary">
          {{ t('nav.contact') }}
        </router-link>
      </div>
    </div>
    
    <div class="about-section-grid">
      <div class="about-col-text">
        <h2 class="section-title">
          {{ locale === 'br' ? 'E aí, Ray Sollium aqui!' : 'Hey, Ray Sollium here!' }}
        </h2>

        <div class="about-text blog-post-content">
          <AboutPt v-if="locale === 'br'" />
          <AboutEn v-else />
        </div>
      </div>
      
      <div class="about-col-info">
        <div class="about-photo-card">
          <div class="about-photo-wrapper">
            <img src="/img/me.png" alt="Pedro Loures Photo" class="about-photo-img" />
          </div>
          <div class="about-photo-details">
            <h3>Pedro Loures</h3>
            <p>Ray Sollium</p>
          </div>
        </div>
        <div class="quick-info-grid">
          <div v-for="info in quickInfo" :key="info.label" class="quick-info-card">
            <i class="fa-solid" :class="info.icon"></i>
            <div>
              <span class="info-label">{{ info.label }}</span>
              <span class="info-value">{{ info.value }}</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="specialties-section">
      <h2 class="section-title text-center">
        {{ locale === 'br' ? 'Minhas Especialidades' : 'My Specialties' }}
      </h2>
      <div class="specialties-grid">
        <div v-for="spec in specialties" :key="spec.title" class="specialty-card">
          <div class="specialty-icon-box">
            <i :class="spec.icon"></i>
          </div>
          <h3>{{ spec.title }}</h3>
          <p>{{ spec.desc }}</p>
        </div>
      </div>
    </div>

    <div class="skills-section">
      <h2 class="section-title text-center">
        {{ locale === 'br' ? 'Habilidades & Tecnologia' : 'Skills & Technology' }}
      </h2>
      <div class="skills-categories-grid">
        <div v-for="cat in skillCategories" :key="cat.name" class="skills-category-card">
          <h3>{{ cat.name }}</h3>
          <div class="skills-tags">
            <span v-for="skill in cat.skills" :key="skill" class="skill-tag">
              {{ skill }}
            </span>
          </div>
        </div>
      </div>
    </div>

    <div class="journey-section">
      <h2 class="section-title text-center">
        {{ locale === 'br' ? 'Minha Trajetória' : 'My Journey' }}
      </h2>
      <div class="journey-timeline">
        <div v-for="(item, index) in journey" :key="item.year" class="timeline-item" :class="{ right: index % 2 === 1 }">
          <div class="timeline-dot"></div>
          <div class="timeline-card">
            <div class="timeline-header">
              <span class="timeline-year">{{ item.year }}</span>
              <span class="timeline-badge">{{ item.type }}</span>
            </div>
            <h3>{{ item.title }}</h3>
            <p>{{ item.desc }}</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
