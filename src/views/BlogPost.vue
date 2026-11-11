<script setup>
import { ref, computed, onMounted, watch, nextTick, reactive } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'

const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()

// Import compiled markdown components
const postModules = import.meta.glob('../posts/*.md', { eager: true })

// Import raw markdown text to parse frontmatter safely
const rawPostModules = import.meta.glob('../posts/*.md', { query: '?raw', eager: true })

const id = computed(() => route.params.id)

const postComponent = computed(() => {
  const suffix = locale.value === 'br' ? 'pt' : 'en'
  const key = `../posts/${id.value}.${suffix}.md`
  return postModules[key]?.default || null
})

const postFrontmatter = computed(() => {
  const suffix = locale.value === 'br' ? 'pt' : 'en'
  const key = `../posts/${id.value}.${suffix}.md`
  const rawContent = rawPostModules[key]?.default || ''
  
  let frontmatter = {}
  const match = rawContent.match(/^---\r?\n([\s\S]+?)\r?\n---/)
  if (match) {
    try {
      frontmatter = yaml.parse(match[1]) || {}
    } catch (e) {
      console.error('Error parsing frontmatter in ' + key, e)
    }
  }
  return frontmatter
})

const videoEmbedUrl = computed(() => {
  const source = postFrontmatter.value.video
  if (typeof source !== 'string' || !source) return ''

  try {
    const url = new URL(source)
    const hostname = url.hostname.toLowerCase().replace(/^www\./, '')

    if (hostname === 'youtu.be') {
      const videoId = url.pathname.split('/').filter(Boolean)[0]
      return videoId ? `https://www.youtube.com/embed/${videoId}${url.search}` : source
    }

    if (hostname === 'youtube.com' || hostname === 'm.youtube.com' || hostname === 'youtube-nocookie.com') {
      if (url.pathname === '/watch') {
        const videoId = url.searchParams.get('v')
        const query = new URLSearchParams(url.search)
        query.delete('v')
        const queryString = query.toString()
        return videoId ? `https://www.youtube.com/embed/${videoId}${queryString ? `?${queryString}` : ''}` : source
      }

      if (url.pathname.startsWith('/shorts/')) {
        const videoId = url.pathname.split('/').filter(Boolean)[1]
        return videoId ? `https://www.youtube.com/embed/${videoId}${url.search}` : source
      }
    }

    if (hostname === 'vimeo.com') {
      const videoId = url.pathname.match(/\/(\d+)(?:\/)?$/)?.[1]
      return videoId ? `https://player.vimeo.com/video/${videoId}${url.search}` : source
    }
  } catch (e) {
    console.warn('Invalid video URL in blog post:', source)
  }

  return source
})

const backRoute = computed(() => {
  return locale.value === 'br' ? '/br/blog' : '/en/blog'
})

// Table of Contents
const headings = ref([])
const showMobileToC = ref(false)

const generateSlug = (text) => {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

const extractHeadings = () => {
  nextTick(() => {
    const content = document.querySelector('.blog-post-content')
    if (!content) return
    const headingEls = content.querySelectorAll('h1, h2, h3')
    headings.value = Array.from(headingEls).map(el => {
      const id = el.id || generateSlug(el.textContent)
      el.id = id
      return {
        id,
        text: el.textContent,
        level: parseInt(el.tagName.charAt(1))
      }
    })
  })
}

const scrollToHeading = (headingId) => {
  const el = document.getElementById(headingId)
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }
}

// Subposts
const expandedSubposts = ref([])

const toggleSubpost = (subId) => {
  const idx = expandedSubposts.value.indexOf(subId)
  if (idx === -1) {
    expandedSubposts.value.push(subId)
  } else {
    expandedSubposts.value.splice(idx, 1)
  }
}

const renderMarkdown = (text) => {
  if (!text) return ''
  return text
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/`(.+?)`/g, '<code>$1</code>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\n/g, '<br>')
}

// Comments
const comments = ref([])
const commentForm = reactive({ name: '', email: '', content: '' })
const commentSubmitting = ref(false)

const fetchComments = async () => {
  try {
    const res = await fetch(`/api/comments.php?post_id=${id.value}`)
    if (res.ok) {
      comments.value = await res.json()
    }
  } catch (e) {
    // API may not be available during SSG or dev without PHP
    console.warn('Comments API not available:', e.message)
  }
}

const submitComment = async () => {
  commentSubmitting.value = true
  try {
    const res = await fetch('/api/comments.php', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        post_id: id.value,
        author_name: commentForm.name,
        author_email: commentForm.email,
        content: commentForm.content
      })
    })
    if (res.ok) {
      const newComment = await res.json()
      comments.value.push(newComment)
      commentForm.name = ''
      commentForm.email = ''
      commentForm.content = ''
    }
  } catch (e) {
    console.error('Failed to submit comment:', e)
  } finally {
    commentSubmitting.value = false
  }
}

const formatDate = (dateStr) => {
  if (!dateStr) return ''
  return new Date(dateStr).toLocaleDateString(locale.value === 'br' ? 'pt-BR' : 'en-US', {
    year: 'numeric', month: 'long', day: 'numeric'
  })
}

onMounted(() => {
  extractHeadings()
  fetchComments()
})

watch(id, () => {
  expandedSubposts.value = []
  headings.value = []
  nextTick(() => {
    extractHeadings()
    fetchComments()
  })
})
</script>

<template>
  <div class="container">
    <div class="blog-post-layout">
      <!-- Desktop ToC Sidebar -->
      <aside v-if="headings.length > 2" class="blog-toc-sidebar">
        <h4>{{ t('blog.tableOfContents') }}</h4>
        <nav>
          <a
            v-for="h in headings"
            :key="h.id"
            :href="'#' + h.id"
            :class="['toc-link', 'toc-level-' + h.level]"
            @click.prevent="scrollToHeading(h.id)"
          >
            {{ h.text }}
          </a>
        </nav>
      </aside>

      <!-- Main Content -->
      <div class="blog-post-body">
        <router-link :to="backRoute" class="btn btn-secondary blog-back-btn">
          <i class="fa-solid fa-arrow-left"></i> {{ t('blog.back') }}
        </router-link>

        <div v-if="postComponent">
          <!-- Metadata Header -->
          <div class="blog-post-meta-header">
            <div class="blog-post-meta-date" v-if="postFrontmatter.date">
              <i class="fa-regular fa-calendar"></i>
              {{ t('blog.postedOn') }} {{ postFrontmatter.date }}
            </div>
            <h1 class="blog-post-meta-title">{{ postFrontmatter.title }}</h1>
            <p v-if="postFrontmatter.description" class="blog-post-meta-desc">
              {{ postFrontmatter.description }}
            </p>
          </div>

          <!-- Video cover takes precedence over the listing cover image. -->
          <div v-if="videoEmbedUrl" class="blog-post-video-hero">
            <iframe
              :src="videoEmbedUrl"
              :title="postFrontmatter.title"
              loading="lazy"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>

          <img
            v-else-if="postFrontmatter.cover"
            :src="postFrontmatter.cover"
            :alt="postFrontmatter.title"
            class="blog-post-cover-hero"
          />

          <!-- Article Content -->
          <article class="blog-post-content">
            <component :is="postComponent" />
          </article>

          <!-- Subposts -->
          <div v-if="postFrontmatter.subposts && postFrontmatter.subposts.length" class="subposts-section">
            <h2>{{ t('blog.subposts') }}</h2>
            <div v-for="sub in postFrontmatter.subposts" :key="sub.id" class="subpost-card">
              <button class="subpost-header" @click="toggleSubpost(sub.id)">
                <i class="fa-solid fa-file-lines"></i>
                <span>{{ sub.title }}</span>
                <i class="fa-solid" :class="expandedSubposts.includes(sub.id) ? 'fa-chevron-up' : 'fa-chevron-down'"></i>
              </button>
              <div v-if="expandedSubposts.includes(sub.id)" class="subpost-body blog-post-content">
                <div v-html="renderMarkdown(sub.content)"></div>
              </div>
            </div>
          </div>

          <!-- Comments Section -->
          <div class="comments-section">
            <h2>{{ t('blog.comments') }} ({{ comments.length }})</h2>

            <!-- Comment Form -->
            <form class="comment-form" @submit.prevent="submitComment">
              <div class="comment-form-row">
                <input v-model="commentForm.name" :placeholder="t('blog.namePlaceholder')" required maxlength="100" />
                <input v-model="commentForm.email" type="email" :placeholder="t('blog.emailPlaceholder')" required maxlength="254" />
              </div>
              <textarea v-model="commentForm.content" :placeholder="t('blog.commentPlaceholder')" required maxlength="2000" rows="4"></textarea>
              <button type="submit" class="btn btn-primary" :disabled="commentSubmitting">
                {{ commentSubmitting ? t('blog.submitting') : t('blog.submitComment') }}
              </button>
            </form>

            <!-- Comments List -->
            <div class="comments-list">
              <div v-for="comment in comments" :key="comment.id" class="comment-item">
                <img :src="comment.avatar_url" class="comment-avatar" />
                <div class="comment-body">
                  <div class="comment-header">
                    <span class="comment-author">{{ comment.author_name }}</span>
                    <span class="comment-date">{{ formatDate(comment.created_at) }}</span>
                  </div>
                  <p class="comment-text">{{ comment.content }}</p>
                </div>
              </div>
              <p v-if="comments.length === 0" class="comments-empty">{{ t('blog.noComments') }}</p>
            </div>
          </div>
        </div>

        <!-- Post Not Found -->
        <div v-else class="blog-post-not-found">
          <h1>Post Not Found</h1>
          <p>The blog post you are looking for does not exist.</p>
        </div>
      </div>
    </div>

    <!-- Mobile ToC Button -->
    <button v-if="headings.length > 2" class="blog-toc-mobile-btn" @click="showMobileToC = !showMobileToC">
      <i class="fa-solid fa-list"></i>
    </button>

    <!-- Mobile ToC Overlay -->
    <div v-if="showMobileToC" class="blog-toc-mobile-overlay" @click="showMobileToC = false">
      <div class="blog-toc-mobile-panel" @click.stop>
        <h4>{{ t('blog.tableOfContents') }}</h4>
        <nav>
          <a
            v-for="h in headings"
            :key="h.id"
            :href="'#' + h.id"
            :class="['toc-link', 'toc-level-' + h.level]"
            @click.prevent="scrollToHeading(h.id); showMobileToC = false"
          >
            {{ h.text }}
          </a>
        </nav>
        <button class="blog-toc-mobile-close" @click="showMobileToC = false">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>
    </div>
  </div>
</template>
