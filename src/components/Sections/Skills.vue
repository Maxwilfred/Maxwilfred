<template>
  <section id="skills" class="skills">
    <div class="container">
      <h2 class="section-title">Compétences Techniques</h2>
      <div class="skills-grid">
        <div class="skill-category">
          <h3>Frontend</h3>
          <div class="skills-list">
            <SkillBar skill="HTML/CSS" level="90" />
            <SkillBar skill="JavaScript" level="85" />
            <SkillBar skill="React" level="80" />
            <SkillBar skill="Vue.js" level="75" />
          </div>
        </div>
        <div class="skill-category">
          <h3>Backend</h3>
          <div class="skills-list">
            <SkillBar skill="PHP" level="80" />
            <SkillBar skill="Python" level="75" />
            <SkillBar skill="Laravel" level="70" />
            <SkillBar skill="Node.js" level="65" />
          </div>
        </div>
        <div class="skill-category">
          <h3>Outils & Méthodologies</h3>
          <div class="skills-tags">
            <span class="skill-tag">Git</span>
            <span class="skill-tag">Responsive Design</span>
            <span class="skill-tag">UI/UX</span>
            <span class="skill-tag">Agile</span>
            <span class="skill-tag">Scrum</span>
            <span class="skill-tag">Figma</span>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import SkillBar from '../UI/SkillBar.vue'
</script>

<style scoped>
.skills {
  padding: 80px 0;
  background: var(--light);
}

.skills-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 3rem;
}

.skill-category h3 {
  color: var(--dark);
  margin-bottom: 1.5rem;
  font-size: 1.3rem;
  border-left: 4px solid var(--secondary);
  padding-left: 1rem;
}

.skills-list {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.skills-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
}

.skill-tag {
  background: white;
  color: var(--secondary);
  padding: 0.5rem 1rem;
  border-radius: 20px;
  font-weight: 500;
  border: 2px solid var(--secondary);
  transition: all 0.3s ease;
}

.skill-tag:hover {
  background: var(--secondary);
  color: white;
  transform: translateY(-2px);
}
</style>