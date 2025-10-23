import { ref } from 'vue'

export function useGitHub() {
  const projects = ref([])
  const loading = ref(false)
  const error = ref(null)

  const fetchProjects = async () => {
    loading.value = true
    error.value = null
    
    try {
      // Note: L'API GitHub sans token a des limites strictes
      // En production, utilisez un token ou un proxy
      const response = await fetch('https://api.github.com/users/Maxwilfred/repos?sort=updated&per_page=20')
      
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des projets')
      }
      
      const data = await response.json()
      projects.value = data
        .filter(repo => !repo.fork) // Exclure les forks si souhaité
        .sort((a, b) => new Date(b.updated_at) - new Date(a.updated_at))
      
    } catch (err) {
      error.value = err.message
      console.error('Erreur GitHub API:', err)
      
      // Fallback: données statiques si l'API échoue
      projects.value = getStaticProjects()
    } finally {
      loading.value = false
    }
  }

  // Données statiques de fallback
  const getStaticProjects = () => [
    {
      id: 1,
      name: "Devoria Tech",
      description: "Agence de développement web et mobile - Site officiel",
      html_url: "https://github.com/Maxwilfred/devoria-tech",
      homepage: "https://devoria-tech.com",
      language: "Vue",
      stargazers_count: 5,
      forks_count: 2,
      topics: ["vue", "javascript", "web-development"],
      updated_at: new Date().toISOString()
    },
    {
      id: 2,
      name: "E-commerce Platform",
      description: "Plateforme e-commerce complète avec Laravel et Vue.js",
      html_url: "https://github.com/Maxwilfred/ecommerce-platform",
      language: "PHP",
      stargazers_count: 3,
      forks_count: 1,
      topics: ["laravel", "vue", "ecommerce", "mysql"],
      updated_at: new Date().toISOString()
    },
    // Ajoutez d'autres projets statiques ici...
  ]

  return {
    projects,
    loading,
    error,
    fetchProjects
  }
}