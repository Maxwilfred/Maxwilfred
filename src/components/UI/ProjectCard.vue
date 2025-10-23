<template>
  <div class="project-card">
    <div class="project-header">
      <h3 class="project-title">{{ project.name }}</h3>
      <div class="project-links">
        <a v-if="project.html_url" :href="project.html_url" target="_blank" class="project-link">
          <i class="fab fa-github"></i>
        </a>
        <a v-if="project.homepage" :href="project.homepage" target="_blank" class="project-link">
          <i class="fas fa-external-link-alt"></i>
        </a>
      </div>
    </div>
    
    <p class="project-description">{{ truncateDescription(project.description) }}</p>
    
    <div class="project-meta">
      <div class="meta-item" v-if="project.language">
        <span class="language-dot" :style="{ backgroundColor: getLanguageColor(project.language) }"></span>
        {{ project.language }}
      </div>
      <div class="meta-item">
        <i class="fas fa-star"></i>
        {{ project.stargazers_count }}
      </div>
      <div class="meta-item">
        <i class="fas fa-code-branch"></i>
        {{ project.forks_count }}
      </div>
    </div>
    
    <div class="project-topics" v-if="project.topics && project.topics.length">
      <span 
        v-for="topic in project.topics.slice(0, 3)" 
        :key="topic" 
        class="topic-tag"
      >
        {{ topic }}
      </span>
      <span v-if="project.topics.length > 3" class="topic-more">
        +{{ project.topics.length - 3 }}
      </span>
    </div>
    
    <div class="project-footer">
      <span class="project-updated">
        Mis à jour {{ formatDate(project.updated_at) }}
      </span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  project: Object
})

const truncateDescription = (description) => {
  if (!description) return 'Aucune description disponible'
  return description.length > 120 
    ? description.substring(0, 120) + '...' 
    : description
}

const getLanguageColor = (language) => {
  const colors = {
    JavaScript: '#f1e05a',
    TypeScript: '#2b7489',
    Python: '#3572A5',
    HTML: '#e34c26',
    CSS: '#563d7c',
    Vue: '#41b883',
    PHP: '#4F5D95',
    Java: '#b07219',
    'C++': '#f34b7d',
    Ruby: '#701516'
  }
  return colors[language] || '#ccc'
}

const formatDate = (dateString) => {
  const date = new Date(dateString)
  return date.toLocaleDateString('fr-FR')
}
</script>

<style scoped>
.project-card {
  background: white;
  border-radius: 12px;
  padding: 1.5rem;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
  transition: all 0.3s ease;
  border: 1px solid #f0f0f0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.project-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.15);
}

.project-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 1rem;
}

.project-title {
  color: var(--dark);
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0;
  flex: 1;
  margin-right: 1rem;
}

.project-links {
  display: flex;
  gap: 0.5rem;
}

.project-link {
  color: var(--gray);
  text-decoration: none;
  padding: 0.3rem;
  border-radius: 4px;
  transition: all 0.3s ease;
}

.project-link:hover {
  color: var(--secondary);
  background: var(--light);
}

.project-description {
  color: var(--gray);
  line-height: 1.5;
  margin-bottom: 1.5rem;
  flex: 1;
}

.project-meta {
  display: flex;
  gap: 1rem;
  margin-bottom: 1rem;
  flex-wrap: wrap;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 0.3rem;
  color: var(--gray);
  font-size: 0.9rem;
}

.language-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  display: inline-block;
}

.project-topics {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1rem;
}

.topic-tag {
  background: var(--light);
  color: var(--secondary);
  padding: 0.2rem 0.6rem;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: 500;
}

.topic-more {
  color: var(--gray);
  font-size: 0.8rem;
  font-style: italic;
}

.project-footer {
  margin-top: auto;
}

.project-updated {
  color: var(--gray);
  font-size: 0.8rem;
}
</style>