<template>
  <section id="about" class="about">
    <div class="container">
      <h2 class="section-title">À propos de moi</h2>
      <div class="about-content">
        <div class="about-text">
          <p>
            Développeur passionné spécialisé en web et mobile. Avec une licence en ingénierie 
            de conception et développement d'applications, et plusieurs projets à mon actif, 
            je crée des solutions innovantes.
          </p>
          <p>
            Rigoureux et engagé, je vise à transformer des idées en applications utiles et 
            esthétiques. Actuellement, je suis en master en Transformation Digitale et je 
            développe Devoria Tech, une agence dédiée à la création de sites et applications modernes.
          </p>
          <div class="about-features">
            <div class="feature">
              <i class="fas fa-rocket"></i>
              <span>Solutions Innovantes</span>
            </div>
            <div class="feature">
              <i class="fas fa-code"></i>
              <span>Code Propre</span>
            </div>
            <div class="feature">
              <i class="fas fa-lightbulb"></i>
              <span>Créativité</span>
            </div>
          </div>
        </div>
        <div class="about-languages">
          <h3>Langues</h3>
          <div class="language-item">
            <span>Français</span>
            <div class="language-level">
              <div class="level-bar" style="width: 95%"></div>
              <span>Excellent</span>
            </div>
          </div>
          <div class="language-item">
            <span>Anglais</span>
            <div class="language-level">
              <div class="level-bar" style="width: 70%"></div>
              <span>Intermédiaire</span>
            </div>
          </div>
          <div class="language-item">
            <span>Arabe</span>
            <div class="language-level">
              <div class="level-bar" style="width: 30%"></div>
              <span>Débutant</span>
            </div>
          </div>
          <div class="language-item">
            <span>Espagnol</span>
            <div class="language-level">
              <div class="level-bar" style="width: 20%"></div>
              <span>Débutant</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: 80px 0;
  background: white;
}

.section-title {
  text-align: center;
  font-size: 2.5rem;
  color: var(--dark);
  margin-bottom: 3rem;
  position: relative;
}

.section-title::after {
  content: '';
  position: absolute;
  bottom: -10px;
  left: 50%;
  transform: translateX(-50%);
  width: 60px;
  height: 4px;
  background: var(--secondary);
}

.about-content {
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: 4rem;
  align-items: start;
}

.about-text p {
  font-size: 1.1rem;
  line-height: 1.7;
  color: var(--gray);
  margin-bottom: 1.5rem;
}

.about-features {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1.5rem;
  margin-top: 2rem;
}

.feature {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem;
  background: var(--light);
  border-radius: 8px;
  transition: transform 0.3s ease;
}

.feature:hover {
  transform: translateY(-5px);
}

.feature i {
  color: var(--secondary);
  font-size: 1.5rem;
}

.feature span {
  font-weight: 600;
  color: var(--dark);
}

.about-languages h3 {
  color: var(--dark);
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
}

.language-item {
  margin-bottom: 1.5rem;
}

.language-item span:first-child {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 600;
  color: var(--dark);
}

.language-level {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.level-bar {
  height: 8px;
  background: var(--secondary);
  border-radius: 4px;
  flex: 1;
}

.language-level span:last-child {
  color: var(--gray);
  font-size: 0.9rem;
  min-width: 80px;
}

@media (max-width: 768px) {
  .about-content {
    grid-template-columns: 1fr;
  }
}
</style>