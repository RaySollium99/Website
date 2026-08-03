import { ViteSSG } from 'vite-ssg'
import App from './App.vue'
import { routes } from './router'
import { useI18n } from './composables/useI18n'
import './style.css'

const routeMeta = {
  '/': { title: 'RaySollium99', description: 'Personal website of RaySollium99 (Pedro Loures) - Full stack developer from Brazil.' },
  '/devices': { title: 'Devices | RaySollium99', description: 'List of tech devices RaySollium99 uses daily.' },
  '/gallery': { title: 'Gallery | RaySollium99', description: 'Art collection of RaySollium99\'s fursona.' },
  '/blog': { title: 'Blog | RaySollium99', description: 'Personal blog with updates and notes from RaySollium99.' },
  '/contact': { title: 'Contact | RaySollium99', description: 'Get in touch with RaySollium99 across all platforms.' },
  '/projects': { title: 'Projects | RaySollium99', description: 'Software projects and work by RaySollium99.' },
  '/cave': { title: 'Community | RaySollium99', description: 'Join the RaySollium99 community.' },
}

function updateMeta(locale) {
  if (typeof document === 'undefined') return
  const path = window.location.pathname
  const baseKey = '/' + (path.split('/').filter(Boolean)[1] || '')
  const meta = routeMeta[baseKey] || routeMeta['/']
  const lang = locale === 'br' ? 'pt-BR' : 'en-US'

  document.title = meta.title
  document.documentElement.lang = lang

  const setMeta = (name, content, attr = 'name') => {
    let el = document.querySelector(`meta[${attr}="${name}"]`)
    if (el) {
      el.setAttribute('content', content)
    } else {
      el = document.createElement('meta')
      el.setAttribute(attr, name)
      el.setAttribute('content', content)
      document.head.appendChild(el)
    }
  }

  setMeta('description', meta.description)
  setMeta('og:title', meta.title, 'property')
  setMeta('og:description', meta.description, 'property')
  setMeta('og:url', 'https://raysollium99.com' + path, 'property')
  setMeta('twitter:title', meta.title)
  setMeta('twitter:description', meta.description)
}

export const createApp = ViteSSG(
  App,
  { routes },
  ({ app, router, isClient }) => {
    router.beforeEach((to, from, next) => {
      const { setLocale } = useI18n()
      const path = to.path

      // Update active translation locale based on current path prefix
      if (path.startsWith('/br') || path === '/br') {
        setLocale('br')
      } else if (path.startsWith('/en') || path === '/en') {
        setLocale('en')
      }

      // Root path language auto-redirect
      if (to.path === '/') {
        let lang = 'en'
        if (isClient) {
          const userLang = navigator.language || navigator.userLanguage
          if (userLang && userLang.toLowerCase().startsWith('pt')) {
            lang = 'br'
          }
        }
        next(`/${lang}`)
      } else {
        next()
      }
    })

    if (isClient) {
      router.afterEach((to) => {
        const { locale } = useI18n()
        updateMeta(locale.value)
      })
    }
  }
)
