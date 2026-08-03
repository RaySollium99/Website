<script setup>
import { computed } from 'vue'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'

const { locale, t } = useI18n()

// Import all markdown files as raw text strings to parse frontmatter safely
const rawPostModules = import.meta.glob('../posts/*.md', { query: '?raw', eager: true })

const posts = computed(() => {
  return Object.keys(rawPostModules).map(path => {
    const rawContent = rawPostModules[path].default || ''
    const filename = path.split('/').pop()
    const id = filename.replace(/\.(en|pt)\.md$/, '')
    const lang = filename.endsWith('.pt.md') ? 'br' : 'en'
    
    // Parse frontmatter block using yaml library
    let frontmatter = {}
    const match = rawContent.match(/^---\r?\n([\s\S]+?)\r?\n---/)
    if (match) {
      try {
        frontmatter = yaml.parse(match[1]) || {}
      } catch (e) {
        console.error('Error parsing frontmatter in ' + path, e)
      }
    }
    
    return {
      id,
      lang,
      title: frontmatter.title || id,
      description: frontmatter.description || '',
      cover: frontmatter.cover || 'https://files.catbox.moe/6sbwz3.png',
      date: frontmatter.date || ''
    }
  })
})

const filteredPosts = computed(() => {
  return posts.value.filter(p => p.lang === locale.value)
})

const locRoute = (id) => {
  const prefix = locale.value === 'br' ? '/br' : '/en'
  return `${prefix}/blog/${id}`
}
</script>

<template>
  <div class="container">
    <h1>{{ t('blog.title') }}</h1>
    <p>{{ t('blog.subtitle') }}</p>
    <br />
    <div v-if="locale === 'br'" class="blog-ai-disclaimer">
      <i class="fa-solid fa-robot"></i>
      <p>{{ t('blog.aiDisclaimer') }}</p>
    </div>
    
    <div class="blog-grid">
      <div v-if="filteredPosts.length === 0" class="blog-no-posts">
        No posts found.
      </div>
      
      <div 
        v-for="post in filteredPosts" 
        :key="post.id" 
        class="blog-grid-card"
      >
        <img :src="post.cover" :alt="post.title" class="blog-grid-cover" />
        <div class="blog-grid-info">
          <div class="blog-grid-meta">
            {{ post.date }}
          </div>
          <h3 class="blog-grid-title">{{ post.title }}</h3>
          <p class="blog-grid-excerpt">{{ post.description }}</p>
          <router-link :to="locRoute(post.id)" class="btn btn-secondary blog-grid-btn">
            {{ t('blog.readMore') }}
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>
