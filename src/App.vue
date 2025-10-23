<template>
  <div id="app">
    <LayoutHeader />
    <main>
      <SectionsHero />
      <SectionsAbout />
      <SectionsSkills />
      <SectionsExperience />
      <SectionsEducation />
      <SectionsProjects />
      <SectionsContact />
    </main>
    <LayoutFooter />
  </div>
</template>

<script setup>
import LayoutHeader from './components/Layout/Header.vue'
import LayoutFooter from './components/Layout/Footer.vue'
import SectionsHero from './components/Sections/Hero.vue'
import SectionsAbout from './components/Sections/About.vue'
import SectionsSkills from './components/Sections/Skills.vue'
import SectionsExperience from './components/Sections/Experience.vue'
import SectionsEducation from './components/Sections/Education.vue'
import SectionsProjects from './components/Sections/Projects.vue'
import SectionsContact from './components/Sections/Contact.vue'
</script>

<style scoped>
#app {
  min-height: 100vh;
}
</style>