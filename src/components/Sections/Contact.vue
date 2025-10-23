<template>
  <section id="contact" class="contact">
    <div class="container">
      <h2 class="section-title">Contactez-moi</h2>
      <div class="contact-content">
        <div class="contact-info">
          <h3>Travaillons ensemble !</h3>
          <p>
            Vous avez un projet en tête ? N'hésitez pas à me contacter. 
            Je suis toujours ouvert à discuter de nouvelles opportunités.
          </p>
          
          <div class="contact-items">
            <div class="contact-item">
              <i class="fas fa-phone"></i>
              <div>
                <h4>Téléphone</h4>
                <p>+212 624 291 947</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-envelope"></i>
              <div>
                <h4>Email</h4>
                <p>d.maxwilfredbl@gmail.com</p>
              </div>
            </div>
            <div class="contact-item">
              <i class="fas fa-map-marker-alt"></i>
              <div>
                <h4>Adresse</h4>
                <p>N° 59 RUE CADI AYAD I Settat, Maroc</p>
              </div>
            </div>
          </div>
          
          <div class="social-links">
            <a href="https://github.com/Maxwilfred" target="_blank" class="social-link">
              <i class="fab fa-github"></i>
            </a>
            <!-- Ajoutez d'autres réseaux sociaux ici -->
          </div>
        </div>
        
        <form class="contact-form" @submit.prevent="submitForm">
          <div class="form-group">
            <label for="name">Nom complet</label>
            <input type="text" id="name" v-model="form.name" required>
          </div>
          <div class="form-group">
            <label for="email">Email</label>
            <input type="email" id="email" v-model="form.email" required>
          </div>
          <div class="form-group">
            <label for="subject">Sujet</label>
            <input type="text" id="subject" v-model="form.subject" required>
          </div>
          <div class="form-group">
            <label for="message">Message</label>
            <textarea id="message" v-model="form.message" rows="5" required></textarea>
          </div>
          <button type="submit" class="btn btn-primary" :disabled="sending">
            {{ sending ? 'Envoi en cours...' : 'Envoyer le message' }}
          </button>
        </form>
      </div>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'

const form = ref({
  name: '',
  email: '',
  subject: '',
  message: ''
})

const sending = ref(false)

const submitForm = async () => {
  sending.value = true
  // Simulation d'envoi
  await new Promise(resolve => setTimeout(resolve, 2000))
  alert('Message envoyé avec succès!')
  form.value = { name: '', email: '', subject: '', message: '' }
  sending.value = false
}
</script>

<style scoped>
.contact {
  padding: 80px 0;
  background: var(--light);
}

.contact-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  max-width: 1000px;
  margin: 0 auto;
}

.contact-info h3 {
  color: var(--dark);
  margin-bottom: 1rem;
  font-size: 1.5rem;
}

.contact-info > p {
  color: var(--gray);
  line-height: 1.6;
  margin-bottom: 2rem;
}

.contact-items {
  margin-bottom: 2rem;
}

.contact-item {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
  padding: 1rem;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
}

.contact-item i {
  color: var(--secondary);
  font-size: 1.2rem;
  width: 20px;
}

.contact-item h4 {
  color: var(--dark);
  margin-bottom: 0.3rem;
}

.contact-item p {
  color: var(--gray);
}

.social-links {
  display: flex;
  gap: 1rem;
}

.social-link {
  color: var(--secondary);
  font-size: 1.5rem;
  transition: color 0.3s ease;
}

.social-link:hover {
  color: var(--primary);
}

.contact-form {
  background: white;
  padding: 2rem;
  border-radius: 10px;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: var(--dark);
  font-weight: 500;
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: 0.8rem;
  border: 2px solid var(--light);
  border-radius: 6px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: var(--secondary);
}

.btn {
  width: 100%;
  padding: 1rem;
  background: var(--secondary);
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn:hover:not(:disabled) {
  background: var(--primary);
  transform: translateY(-2px);
}

.btn:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

@media (max-width: 768px) {
  .contact-content {
    grid-template-columns: 1fr;
  }
}
</style>