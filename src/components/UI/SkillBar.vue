<template>
  <div class="skill">
    <div class="skill-header">
      <span class="skill-name">{{ skill }}</span>
      <span class="skill-percentage">{{ level }}%</span>
    </div>
    <div class="skill-bar">
      <div 
        class="skill-progress" 
        :style="{ width: level + '%' }"
        :class="getSkillLevelClass(level)"
      ></div>
    </div>
  </div>
</template>

<script setup>
defineProps({
  skill: String,
  level: Number
})

const getSkillLevelClass = (level) => {
  if (level >= 80) return 'expert'
  if (level >= 60) return 'advanced'
  return 'intermediate'
}
</script>

<style scoped>
.skill {
  margin-bottom: 1rem;
}

.skill-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 0.5rem;
}

.skill-name {
  font-weight: 600;
  color: var(--dark);
}

.skill-percentage {
  color: var(--gray);
  font-size: 0.9rem;
}

.skill-bar {
  height: 8px;
  background: #e0e0e0;
  border-radius: 4px;
  overflow: hidden;
}

.skill-progress {
  height: 100%;
  border-radius: 4px;
  transition: width 1s ease-in-out;
}

.skill-progress.expert {
  background: linear-gradient(90deg, var(--secondary), #27ae60);
}

.skill-progress.advanced {
  background: linear-gradient(90deg, var(--secondary), #f39c12);
}

.skill-progress.intermediate {
  background: linear-gradient(90deg, var(--secondary), #e74c3c);
}
</style>