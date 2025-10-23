<template>
  <footer class="footer">
    <div class="container">
      <div class="footer-content">
        <div class="footer-info">
          <h3>DJASRANGUÉ G. Maxwellfred</h3>
          <p>Chef de Projet Digital en devenir</p>
          <p>Transformons vos idées en réalité digitale</p>
        </div>
        <div class="footer-contact">
          <h4>Contact</h4>
          <p>📱 +212 624 291 947</p>
          <p>📧 d.maxwilfredbl@gmail.com</p>
          <p>📍 Settat, Maroc</p>
        </div>
        <div class="footer-social">
          <h4>Réseaux</h4>
          <div class="social-links">
            <a href="https://github.com/Maxwilfred" target="_blank" class="social-link">
              <i class="fab fa-github"></i>
            </a>
            <!-- Ajoutez d'autres réseaux sociaux ici -->
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2024 DJASRANGUÉ G. Maxwellfred. Tous droits réservés.</p>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  background: var(--dark);
  color: white;
  padding: 3rem 0 1rem;
}

.footer-content {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 2rem;
}

.footer-info h3 {
  color: var(--secondary);
  margin-bottom: 1rem;
}

.footer-contact h4,
.footer-social h4 {
  margin-bottom: 1rem;
  color: var(--light);
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  color: white;
  font-size: 1.5rem;
  transition: color 0.3s ease;
}

.social-link:hover {
  color: var(--secondary);
}

.footer-bottom {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding-top: 1rem;
  text-align: center;
  color: var(--gray);
}
</style>