<template>
  <section id="projects" class="projects">
    <div class="container">
      <h2 class="section-title">Mes Projets GitHub</h2>
      <p class="section-subtitle">Découvrez mes 11 repositories GitHub avec des projets concrets</p>
      
      <div v-if="loading" class="loading">
        <i class="fas fa-spinner fa-spin"></i>
        <p>Chargement des projets...</p>
      </div>
      
      <div v-else-if="error" class="error">
        <i class="fas fa-exclamation-triangle"></i>
        <p>{{ error }}</p>
        <button @click="fetchProjects" class="btn btn-primary">Réessayer</button>
      </div>
      
      <div v-else class="projects-grid">
        <ProjectCard
          v-for="project in projects"
          :key="project.id"
          :project="project"
        />
      </div>
      
      <div class="github-cta">
        <a href="https://github.com/Maxwilfred" target="_blank" class="btn btn-secondary">
          <i class="fab fa-github"></i>
          Voir tous mes projets sur GitHub
        </a>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useGitHub } from '../../composables/useGitHub'
import ProjectCard from '../UI/ProjectCard.vue'

const { projects, loading, error, fetchProjects } = useGitHub()

onMounted(() => {
  fetchProjects()
})
</script>

<style scoped>
.projects {
  padding: 80px 0;
  background: white;
}

.section-subtitle {
  text-align: center;
  color: var(--gray);
  margin-bottom: 3rem;
  font-size: 1.1rem;
}

.projects-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
}

.loading, .error {
  text-align: center;
  padding: 3rem;
  color: var(--gray);
}

.loading i, .error i {
  font-size: 3rem;
  margin-bottom: 1rem;
}

.error {
  color: var(--accent);
}

.github-cta {
  text-align: center;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 12px 30px;
  border-radius: 8px;
  text-decoration: none;
  font-weight: 600;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.btn-primary {
  background: var(--secondary);
  color: white;
}

.btn-secondary {
  background: transparent;
  color: var(--secondary);
  border-color: var(--secondary);
}

.btn-secondary:hover {
  background: var(--secondary);
  color: white;
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}
</style>