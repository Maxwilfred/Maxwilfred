<template>
  <nav class="navigation" :class="{ 'mobile-open': isMobileOpen }">
    <div class="nav-container">
      <div class="nav-logo">
        <a href="#home" @click="closeMobileMenu">Maxwilfred</a>
      </div>
      
      <div class="nav-links">
        <a 
          v-for="link in navLinks" 
          :key="link.id"
          :href="link.href" 
          class="nav-link"
          :class="{ 'active': activeSection === link.id }"
          @click="handleNavClick(link.id)"
        >
          <i :class="link.icon"></i>
          <span>{{ link.text }}</span>
        </a>
      </div>
      
      <button class="mobile-toggle" @click="toggleMobileMenu">
        <span></span>
        <span></span>
        <span></span>
      </button>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMobileOpen = ref(false)
const activeSection = ref('home')

const navLinks = [
  { id: 'home', href: '#home', text: 'Accueil', icon: 'fas fa-home' },
  { id: 'about', href: '#about', text: 'À propos', icon: 'fas fa-user' },
  { id: 'skills', href: '#skills', text: 'Compétences', icon: 'fas fa-code' },
  { id: 'experience', href: '#experience', text: 'Expérience', icon: 'fas fa-briefcase' },
  { id: 'projects', href: '#projects', text: 'Projets', icon: 'fas fa-project-diagram' },
  { id: 'contact', href: '#contact', text: 'Contact', icon: 'fas fa-envelope' }
]

const toggleMobileMenu = () => {
  isMobileOpen.value = !isMobileOpen.value
}

const closeMobileMenu = () => {
  isMobileOpen.value = false
}

const handleNavClick = (sectionId) => {
  activeSection.value = sectionId
  closeMobileMenu()
}

const handleScroll = () => {
  const sections = navLinks.map(link => link.id)
  const scrollPosition = window.scrollY + 100

  for (const sectionId of sections) {
    const element = document.getElementById(sectionId)
    if (element) {
      const offsetTop = element.offsetTop
      const offsetBottom = offsetTop + element.offsetHeight

      if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
        activeSection.value = sectionId
        break
      }
    }
  }
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll)
  // Déclencher une fois au chargement
  handleScroll()
})

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll)
})
</script>

<style scoped>
.navigation {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  z-index: 1000;
  transition: all 0.3s ease;
  border-bottom: 1px solid rgba(0, 0, 0, 0.1);
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 70px;
}

.nav-logo a {
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--primary);
  text-decoration: none;
}

.nav-links {
  display: flex;
  gap: 2rem;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: var(--dark);
  text-decoration: none;
  font-weight: 500;
  padding: 0.5rem 1rem;
  border-radius: 6px;
  transition: all 0.3s ease;
}

.nav-link:hover,
.nav-link.active {
  background: var(--secondary);
  color: white;
}

.nav-link i {
  font-size: 0.9rem;
}

.mobile-toggle {
  display: none;
  flex-direction: column;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0.5rem;
}

.mobile-toggle span {
  width: 25px;
  height: 3px;
  background: var(--dark);
  margin: 2px 0;
  transition: 0.3s;
  border-radius: 2px;
}

@media (max-width: 768px) {
  .nav-links {
    position: fixed;
    top: 70px;
    left: 0;
    width: 100%;
    background: white;
    flex-direction: column;
    padding: 1rem;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
    transform: translateY(-100%);
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
  }

  .navigation.mobile-open .nav-links {
    transform: translateY(0);
    opacity: 1;
    visibility: visible;
  }

  .mobile-toggle {
    display: flex;
  }

  .navigation.mobile-open .mobile-toggle span:nth-child(1) {
    transform: rotate(45deg) translate(5px, 5px);
  }

  .navigation.mobile-open .mobile-toggle span:nth-child(2) {
    opacity: 0;
  }

  .navigation.mobile-open .mobile-toggle span:nth-child(3) {
    transform: rotate(-45deg) translate(7px, -6px);
  }
}
</style>