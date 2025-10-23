import { ref, onMounted } from 'vue'

export function useAnimation() {
  const animated = ref(false)

  const animateOnScroll = (element, animationClass = 'fade-in-up') => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add(animationClass)
            animated.value = true
          }
        })
      },
      { threshold: 0.1 }
    )

    onMounted(() => {
      const el = typeof element === 'string' 
        ? document.querySelector(element) 
        : element.value || element
      
      if (el) observer.observe(el)
    })

    return { animated }
  }

  return {
    animateOnScroll
  }
}