<template>
  <section id="experience" class="experience">
    <div class="container">
      <h2 class="section-title">Expérience Professionnelle</h2>
      <div class="timeline">
        <TimelineItem
          date="Juillet 2024 - Octobre 2024"
          title="Téléconseiller"
          company="Teleperformance - Casablanca"
          :tags="['Service client', 'Centre d\'appels']"
        />
        <TimelineItem
          date="Juillet 2023 - Mars 2024"
          title="Responsable Achat et Administrateur Site Web"
          company="SEMBACO SARL"
          :tags="['Gestion', 'Développement web', 'Administration']"
        />
        <TimelineItem
          date="Mars 2023 - Avril 2023"
          title="Stagiaire"
          company="UNO AVIATION"
          :tags="['Stage', 'Développement']"
        />
        <TimelineItem
          date="Mars 2021 - Juin 2021"
          title="Stagiaire"
          company="Auto Entrepreneurs Redouane Radi"
          :tags="['Stage', 'Développement web']"
        />
      </div>
    </div>
  </section>
</template>

<script setup>
import TimelineItem from '../UI/Timeline.vue'
</script>

<style scoped>
.experience {
  padding: 80px 0;
  background: white;
}

.timeline {
  max-width: 800px;
  margin: 0 auto;
  position: relative;
}

.timeline::before {
  content: '';
  position: absolute;
  left: 30px;
  top: 0;
  bottom: 0;
  width: 2px;
  background: var(--secondary);
}

@media (max-width: 768px) {
  .timeline::before {
    left: 20px;
  }
}
</style>