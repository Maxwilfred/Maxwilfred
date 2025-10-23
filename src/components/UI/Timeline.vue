<template>
  <div class="timeline-item">
    <div class="timeline-marker">
      <i class="fas fa-briefcase"></i>
    </div>
    <div class="timeline-content">
      <div class="timeline-date">{{ date }}</div>
      <h3 class="timeline-title">{{ title }}</h3>
      <p class="timeline-company">{{ company }}</p>
      <div class="timeline-tags">
        <span v-for="tag in tags" :key="tag" class="tag">{{ tag }}</span>
      </div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  date: String,
  title: String,
  company: String,
  tags: Array
})
</script>

<style scoped>
.timeline-item {
  display: flex;
  gap: 2rem;
  margin-bottom: 3rem;
  position: relative;
}

.timeline-marker {
  width: 60px;
  height: 60px;
  background: var(--secondary);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
  position: relative;
  z-index: 2;
}

.timeline-marker i {
  font-size: 1.2rem;
}

.timeline-content {
  flex: 1;
  background: white;
  padding: 1.5rem;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease;
}

.timeline-content:hover {
  transform: translateX(10px);
}

.timeline-date {
  color: var(--secondary);
  font-weight: 600;
  margin-bottom: 0.5rem;
  font-size: 0.9rem;
}

.timeline-title {
  color: var(--dark);
  margin-bottom: 0.5rem;
  font-size: 1.2rem;
}

.timeline-company {
  color: var(--gray);
  margin-bottom: 1rem;
  font-weight: 500;
}

.timeline-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.tag {
  background: var(--light);
  color: var(--secondary);
  padding: 0.3rem 0.8rem;
  border-radius: 15px;
  font-size: 0.8rem;
  font-weight: 500;
  border: 1px solid var(--secondary);
}

@media (max-width: 768px) {
  .timeline-item {
    gap: 1rem;
  }
  
  .timeline-marker {
    width: 40px;
    height: 40px;
  }
  
  .timeline-marker i {
    font-size: 1rem;
  }
}
</style>