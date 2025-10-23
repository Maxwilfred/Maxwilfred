<template>
  <section id="education" class="education">
    <div class="container">
      <h2 class="section-title">Formation</h2>
      <div class="education-timeline">
        <div class="education-item">
          <div class="education-year">2024-2026</div>
          <div class="education-content">
            <h3>MASTER PROFESSIONNEL EN TRANSFORMATION DIGITALE</h3>
            <p class="institution">ECOLE NATIONALE DES SCIENCES APPLIQUÉES DE KENITRA</p>
          </div>
        </div>
        <div class="education-item">
          <div class="education-year">2021-2022</div>
          <div class="education-content">
            <h3>LICENCE UNIVERSITAIRE PROFESSIONNELLE EN INGÉNIERIE DE CONCEPTION ET DÉVELOPPEMENT D'APPLICATION</h3>
            <p class="institution">UNIVERSITE HASSAN 1er</p>
          </div>
        </div>
        <div class="education-item">
          <div class="education-year">2019-2021</div>
          <div class="education-content">
            <h3>DIPLÔME DE TECHNICIEN SPÉCIALISÉ EN DÉVELOPPEMENT INFORMATIQUE</h3>
            <p class="institution">INSTITUT SPÉCIALISÉ DE TECHNOLOGIE APPLIQUÉE</p>
          </div>
        </div>
        <div class="education-item">
          <div class="education-year">2018-2019</div>
          <div class="education-content">
            <h3>COURS PRÉPARATOIRE D'ACCÈS AUX GRANDES ÉCOLES</h3>
            <p class="institution">COMPLEXE HOSPITALO-UNIVERSITAIRE LE BON SAMARITAIN</p>
          </div>
        </div>
        <div class="education-item">
          <div class="education-year">2017-2018</div>
          <div class="education-content">
            <h3>BACCALAURÉAT SCIENTIFIQUE SÉRIE D, MENTION BIEN</h3>
            <p class="institution">LYCÉE AHMED MANGUE</p>
          </div>
        </div>
      </div>
      
      <div class="certifications">
        <h3>Certifications</h3>
        <div class="certs-grid">
          <div class="cert-item">
            <i class="fas fa-certificate"></i>
            <div>
              <h4>Développement Web Frontend</h4>
              <p>Coursera</p>
            </div>
          </div>
          <div class="cert-item">
            <i class="fas fa-certificate"></i>
            <div>
              <h4>Développement Web Backend</h4>
              <p>Coursera</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.education {
  padding: 80px 0;
  background: var(--light);
}

.education-timeline {
  max-width: 800px;
  margin: 0 auto 4rem;
}

.education-item {
  display: flex;
  gap: 2rem;
  margin-bottom: 2.5rem;
  padding: 1.5rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.education-item:hover {
  transform: translateY(-5px);
}

.education-year {
  background: var(--secondary);
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 600;
  height: fit-content;
  min-width: 120px;
  text-align: center;
}

.education-content h3 {
  color: var(--dark);
  margin-bottom: 0.5rem;
  font-size: 1.1rem;
}

.institution {
  color: var(--gray);
  font-weight: 500;
}

.certifications h3 {
  text-align: center;
  color: var(--dark);
  margin-bottom: 2rem;
  font-size: 1.5rem;
}

.certs-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1.5rem;
  max-width: 600px;
  margin: 0 auto;
}

.cert-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1.5rem;
  background: white;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
}

.cert-item i {
  color: var(--secondary);
  font-size: 2rem;
}

.cert-item h4 {
  color: var(--dark);
  margin-bottom: 0.3rem;
}

.cert-item p {
  color: var(--gray);
}

@media (max-width: 768px) {
  .education-item {
    flex-direction: column;
    gap: 1rem;
  }
  
  .education-year {
    align-self: flex-start;
  }
}
</style>