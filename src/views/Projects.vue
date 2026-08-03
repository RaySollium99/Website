<script setup>
import { ref, computed } from 'vue'
import yaml from 'yaml'
import { useI18n } from '../composables/useI18n'
import rawProjects from '../data/projects.yaml?raw'

const { locale, t } = useI18n()
const allProjects = computed(() => yaml.parse(rawProjects))

const activeType = ref('all')
const expandedProject = ref(null)

const projectTypes = ['all', 'personal', 'community', 'itacloud', 'contributed']

const projects = computed(() => {
  const lang = locale.value === 'br' ? 'pt' : 'en'
  return allProjects.value.map(p => ({
    ...p,
    description: p.description[lang] || p.description.en
  }))
})

const filteredProjects = computed(() => {
  if (activeType.value === 'all') return projects.value
  return projects.value.filter(p => p.type === activeType.value)
})

const setFilter = (type) => {
  activeType.value = type
}

const toggleSubProjects = (name) => {
  expandedProject.value = expandedProject.value === name ? null : name
}

const typeColors = {
  personal: { bg: 'rgba(228, 27, 33, 0.1)', border: 'rgba(228, 27, 33, 0.3)', text: '#E41B21' },
  community: { bg: 'rgba(59, 130, 246, 0.1)', border: 'rgba(59, 130, 246, 0.3)', text: '#3b82f6' },
  itacloud: { bg: 'rgba(34, 197, 94, 0.1)', border: 'rgba(34, 197, 94, 0.3)', text: '#22c55e' },
  contributed: { bg: 'rgba(168, 85, 247, 0.1)', border: 'rgba(168, 85, 247, 0.3)', text: '#a855f7' },
}

const statusColors = {
  active: { bg: 'rgba(34, 197, 94, 0.1)', border: 'rgba(34, 197, 94, 0.3)', text: '#22c55e' },
  archived: { bg: 'rgba(148, 163, 184, 0.1)', border: 'rgba(148, 163, 184, 0.3)', text: '#94a3b8' },
  dev: { bg: 'rgba(250, 204, 21, 0.1)', border: 'rgba(250, 204, 21, 0.3)', text: '#facc15' },
}

const getTypeStyle = (type) => {
  const s = typeColors[type] || typeColors.personal
  return { backgroundColor: s.bg, borderColor: s.border, color: s.text }
}

const getStatusStyle = (status) => {
  const s = statusColors[status] || statusColors.active
  return { backgroundColor: s.bg, borderColor: s.border, color: s.text }
}
</script>

<template>
  <div class="container">
    <h1>{{ t('projects.title') }}</h1>
    <p>{{ t('projects.subtitle') }}</p>
    <br />
    
    <div class="project-type-filters">
      <button
        v-for="type in projectTypes"
        :key="type"
        :class="{ active: activeType === type }"
        @click="setFilter(type)"
      >
        {{ t('projects.filter' + type.charAt(0).toUpperCase() + type.slice(1)) }}
      </button>
    </div>

    <div class="projects-grid">
      <div v-for="project in filteredProjects" :key="project.name" class="project-card">
        <div class="project-name-row">
          <i v-if="project.icon" :class="project.icon" class="project-icon"></i>
          <h3 class="project-name">{{ project.name }}</h3>
        </div>
        <p class="project-desc">{{ project.description }}</p>
        <div class="project-tags">
          <span v-for="tag in project.tags" :key="tag" class="project-tag">
            {{ tag }}
          </span>
        </div>
        <div class="project-links-row">
          <a
            v-if="project.url"
            :href="project.url"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link-btn icon-only"
            :title="t('projects.viewWebsite')"
          >
            <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
          <a
            v-if="project.github"
            :href="project.github"
            target="_blank"
            rel="noopener noreferrer"
            class="project-link-btn icon-only"
            :title="t('projects.viewGitHub')"
          >
            <i class="fa-brands fa-github"></i>
          </a>
          <button
            v-if="project.subProjects && project.subProjects.length"
            class="project-link-btn icon-only"
            :class="{ active: expandedProject === project.name }"
            @click="toggleSubProjects(project.name)"
          >
            <i class="fa-solid fa-folder-tree"></i>
          </button>
        </div>
        <div v-if="project.subProjects && project.subProjects.length && expandedProject === project.name" class="subproject-list">
          <div v-for="sub in project.subProjects" :key="sub.name" class="subproject-item">
            <a v-if="sub.url" :href="sub.url" target="_blank" rel="noopener noreferrer" class="subproject-name subproject-link">
              {{ sub.name }} <i class="fa-solid fa-arrow-up-right-from-square"></i>
            </a>
            <span v-else class="subproject-name">{{ sub.name }}</span>
            <span class="subproject-desc">{{ sub.description[locale === 'br' ? 'pt' : 'en'] }}</span>
          </div>
        </div>
        <div class="project-footer">
          <span class="project-year">{{ project.year }}</span>
          <div class="project-badges">
            <span class="project-type-badge" :style="getTypeStyle(project.type)">
              {{ t('projects.filter' + project.type.charAt(0).toUpperCase() + project.type.slice(1)) }}
            </span>
            <span class="project-status" :style="getStatusStyle(project.status)">
              {{ project.status }}
            </span>
          <span v-if="project.license" class="project-license">{{ project.license }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
