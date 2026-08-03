import { ref, computed } from 'vue'
import en from '../locales/en.json'
import pt from '../locales/pt.json'

const locales = {
  en,
  br: pt
}

const currentLocale = ref('en')

export function useI18n() {
  const t = (key, params = {}) => {
    const keys = key.split('.')
    let value = locales[currentLocale.value]
    for (const k of keys) {
      if (value && value[k] !== undefined) {
        value = value[k]
      } else {
        return key
      }
    }
    
    if (typeof value === 'string') {
      let result = value
      Object.keys(params).forEach(p => {
        result = result.replace(`{${p}}`, params[p])
      })
      return result
    }
    
    return value
  }

  const setLocale = (locale) => {
    if (locales[locale]) {
      currentLocale.value = locale
      if (typeof document !== 'undefined') {
        document.documentElement.lang = locale === 'br' ? 'pt-BR' : 'en-US'
      }
    }
  }

  return {
    locale: currentLocale,
    t,
    setLocale
  }
}
