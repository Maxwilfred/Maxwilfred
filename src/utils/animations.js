// Animations et transitions

/**
 * Animation d'apparition au défilement
 */
export const initScrollAnimations = () => {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in')
        observer.unobserve(entry.target)
      }
    })
  }, observerOptions)

  // Observer les éléments avec la classe 'scroll-animate'
  document.querySelectorAll('.scroll-animate').forEach(el => {
    observer.observe(el)
  })
}

/**
 * Animation de compteur
 */
export const animateCounter = (element, target, duration = 2000) => {
  let start = 0
  const increment = target / (duration / 16)
  const timer = setInterval(() => {
    start += increment
    if (start >= target) {
      element.textContent = target
      clearInterval(timer)
    } else {
      element.textContent = Math.floor(start)
    }
  }, 16)
}

/**
 * Animation de typing
 */
export const typeWriter = (element, text, speed = 50) => {
  let i = 0
  element.textContent = ''
  
  const timer = setInterval(() => {
    if (i < text.length) {
      element.textContent += text.charAt(i)
      i++
    } else {
      clearInterval(timer)
    }
  }, speed)
}

/**
 * Animation de particules pour le background
 */
export const createParticles = (container, count = 30) => {
  for (let i = 0; i < count; i++) {
    const particle = document.createElement('div')
    particle.className = 'particle'
    
    // Position aléatoire
    const posX = Math.random() * 100
    const posY = Math.random() * 100
    
    // Taille aléatoire
    const size = Math.random() * 3 + 1
    
    // Animation aléatoire
    const duration = Math.random() * 20 + 10
    const delay = Math.random() * 5
    
    particle.style.cssText = `
      left: ${posX}%;
      top: ${posY}%;
      width: ${size}px;
      height: ${size}px;
      animation-duration: ${duration}s;
      animation-delay: ${delay}s;
    `
    
    container.appendChild(particle)
  }
}

/**
 * Gestion des animations CSS
 */
export const animateCSS = (element, animation, prefix = 'animate__') => {
  return new Promise((resolve) => {
    const animationName = `${prefix}${animation}`
    
    element.classList.add(`${prefix}animated`, animationName)
    
    function handleAnimationEnd() {
      element.classList.remove(`${prefix}animated`, animationName)
      element.removeEventListener('animationend', handleAnimationEnd)
      resolve('Animation ended')
    }
    
    element.addEventListener('animationend', handleAnimationEnd)
  })
}