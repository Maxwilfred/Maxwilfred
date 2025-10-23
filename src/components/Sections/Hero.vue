<template>
  <section class="hero">
    <div class="container">
      <div class="hero-content">
        <div class="hero-text">
          <h1 class="hero-title">
            Bonjour, je suis <span class="highlight">Maxwilfred</span>
          </h1>
          <h2 class="hero-subtitle">Chef de Projet Digital en devenir</h2>
          <p class="hero-description">
            Développeur passionné spécialisé en web et mobile. Je transforme des idées 
            en applications utiles et esthétiques. Actuellement en Master Transformation Digitale 
            et fondateur de Devoria Tech.
          </p>
          <div class="hero-actions">
            <a href="#projects" class="btn btn-primary">Voir mes projets</a>
            <a href="#contact" class="btn btn-secondary">Me contacter</a>
          </div>
        </div>
        <div class="hero-image">
          <div class="image-placeholder">
            <i class="fas fa-user"></i>
            <p>Photo de profil</p>
          </div>
        </div>
      </div>
      <div class="hero-stats">
        <div class="stat">
          <h3>11+</h3>
          <p>Projets GitHub</p>
        </div>
        <div class="stat">
          <h3>3+</h3>
          <p>Années d'étude</p>
        </div>
        <div class="stat">
          <h3>4</h3>
          <p>Langages maîtrisés</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  padding: 120px 0 80px;
  background: linear-gradient(135deg, var(--light) 0%, #ffffff 100%);
}

.hero-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  margin-bottom: 4rem;
}

.hero-title {
  font-size: 3.5rem;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1rem;
  color: var(--dark);
}

.highlight {
  color: var(--secondary);
}

.hero-subtitle {
  font-size: 1.5rem;
  color: var(--gray);
  margin-bottom: 1.5rem;
  font-weight: 500;
}

.hero-description {
  font-size: 1.1rem;
  line-height: 1.6;
  color: var(--gray);
  margin-bottom: 2rem;
}

.hero-actions {
  display: flex;
  gap: 1rem;
}

.btn {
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

.btn-primary:hover {
  background: var(--primary);
  transform: translateY(-2px);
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

.hero-image {
  display: flex;
  justify-content: center;
}

.image-placeholder {
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: var(--light);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  color: var(--gray);
  border: 4px solid var(--secondary);
}

.image-placeholder i {
  font-size: 4rem;
  margin-bottom: 1rem;
}

.hero-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
  gap: 2rem;
  text-align: center;
}

.stat h3 {
  font-size: 2.5rem;
  color: var(--secondary);
  margin-bottom: 0.5rem;
}

.stat p {
  color: var(--gray);
  font-weight: 500;
}

@media (max-width: 768px) {
  .hero-content {
    grid-template-columns: 1fr;
    text-align: center;
  }
  
  .hero-title {
    font-size: 2.5rem;
  }
  
  .hero-actions {
    justify-content: center;
    flex-wrap: wrap;
  }
}
</style>