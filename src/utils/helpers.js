// Fonctions utilitaires

/**
 * Formate une date en français
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'Date non disponible'
  
  const date = new Date(dateString)
  return new Intl.DateTimeFormat('fr-FR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  }).format(date)
}

/**
 * Tronque un texte avec une limite de caractères
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return ''
  if (text.length <= maxLength) return text
  
  return text.substring(0, maxLength) + '...'
}

/**
 * Génère un identifiant unique
 */
export const generateId = () => {
  return `id_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
}

/**
 * Filtre et trie les repositories GitHub
 */
export const processRepositories = (repos, options = {}) => {
  const {
    excludeForks = true,
    sortBy = 'updated',
    limit = 20
  } = options

  let filteredRepos = [...repos]

  // Exclure les forks si demandé
  if (excludeForks) {
    filteredRepos = filteredRepos.filter(repo => !repo.fork)
  }

  // Trier les repositories
  filteredRepos.sort((a, b) => {
    switch (sortBy) {
      case 'stars':
        return b.stargazers_count - a.stargazers_count
      case 'forks':
        return b.forks_count - a.forks_count
      case 'size':
        return b.size - a.size
      case 'updated':
      default:
        return new Date(b.updated_at) - new Date(a.updated_at)
    }
  })

  // Limiter le nombre de résultats
  return filteredRepos.slice(0, limit)
}

/**
 * Calcule le niveau de compétence en fonction du pourcentage
 */
export const getSkillLevel = (percentage) => {
  if (percentage >= 90) return { level: 'Expert', color: '#27ae60' }
  if (percentage >= 75) return { level: 'Avancé', color: '#f39c12' }
  if (percentage >= 60) return { level: 'Intermédiaire', color: '#e74c3c' }
  return { level: 'Débutant', color: '#95a5a6' }
}

/**
 * Validation d'email
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

/**
 * Copie du texte dans le presse-papier
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    // Fallback pour les anciens navigateurs
    const textArea = document.createElement('textarea')
    textArea.value = text
    document.body.appendChild(textArea)
    textArea.select()
    document.execCommand('copy')
    document.body.removeChild(textArea)
    return true
  }
}

/**
 * Défilement fluide vers un élément
 */
export const smoothScrollTo = (elementId) => {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    })
  }
}

/**
 * Formatage des nombres (stars, forks, etc.)
 */
export const formatNumber = (num) => {
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'k'
  }
  return num.toString()
}