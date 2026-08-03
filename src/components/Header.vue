<script setup>
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from '../composables/useI18n'

const route = useRoute()
const router = useRouter()
const { locale, t, setLocale } = useI18n()

const isMenuOpen = ref(false)

const locRoute = (path) => {
  const prefix = locale.value === 'br' ? '/br' : '/en'
  return path === '/' ? prefix : `${prefix}${path}`
}

const isRouteActive = (path) => {
  const currentPath = route.path
  if (path === '/') {
    return currentPath === '/en' || currentPath === '/en/' || currentPath === '/br' || currentPath === '/br/'
  }
  return currentPath.includes(path)
}

const changeLang = (lang) => {
  setLocale(lang)
  const currentPath = route.path
  let newPath = currentPath
  
  if (lang === 'br') {
    if (currentPath.startsWith('/en')) {
      newPath = currentPath.replace('/en', '/br')
    } else if (!currentPath.startsWith('/br')) {
      newPath = '/br' + (currentPath === '/' ? '' : currentPath)
    }
  } else {
    if (currentPath.startsWith('/br')) {
      newPath = currentPath.replace('/br', '/en')
    } else if (!currentPath.startsWith('/en')) {
      newPath = '/en' + (currentPath === '/' ? '' : currentPath)
    }
  }
  router.push(newPath)
  isMenuOpen.value = false
}

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header>
    <div class="nav-container">
      <router-link :to="locRoute('/')" class="nav-logo" @click="closeMenu">
        <img src="/img/raysollium99.png" alt="RaySollium99 Logo" />
        <span>RaySollium99</span>
      </router-link>
      
      <!-- Hamburger Toggle Button -->
      <button 
        class="nav-toggle" 
        @click="isMenuOpen = !isMenuOpen" 
        :aria-label="isMenuOpen ? 'Close Menu' : 'Open Menu'"
      >
        <i class="fa-solid" :class="isMenuOpen ? 'fa-xmark' : 'fa-bars'"></i>
      </button>
      
      <nav :class="{ 'nav-open': isMenuOpen }">
        <ul class="nav-links">
          <li>
            <router-link :to="locRoute('/')" :class="{ active: isRouteActive('/') }" @click="closeMenu">
              {{ t('nav.home') }}
            </router-link>
          </li>
          <li>
            <router-link :to="locRoute('/devices')" :class="{ active: isRouteActive('/devices') }" @click="closeMenu">
              {{ t('nav.devices') }}
            </router-link>
          </li>
          <li>
            <router-link :to="locRoute('/gallery')" :class="{ active: isRouteActive('/gallery') }" @click="closeMenu">
              {{ t('nav.gallery') }}
            </router-link>
          </li>
          <li>
            <router-link :to="locRoute('/projects')" :class="{ active: isRouteActive('/projects') }" @click="closeMenu">
              {{ t('nav.projects') }}
            </router-link>
          </li>
          <li>
            <router-link :to="locRoute('/blog')" :class="{ active: isRouteActive('/blog') }" @click="closeMenu">
              {{ t('nav.blog') }}
            </router-link>
          </li>
          <li>
            <router-link :to="locRoute('/contact')" :class="{ active: isRouteActive('/contact') }" @click="closeMenu">
              {{ t('nav.contact') }}
            </router-link>
          </li>
          
          <li class="lang-selector-item">
            <div class="lang-selector">
              <button 
                class="lang-btn" 
                :class="{ active: locale === 'en' }" 
                @click="changeLang('en')"
              >
                en
              </button>
              <button 
                class="lang-btn" 
                :class="{ active: locale === 'br' }" 
                @click="changeLang('br')"
              >
                br
              </button>
            </div>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
