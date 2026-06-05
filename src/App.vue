<template>
  <div class="min-h-screen bg-surface selection:bg-accent selection:text-white scroll-smooth">
    <Navbar />

    <main>
      <Hero />
      <Experience />
      <Projects />
      <Expertise />
      <Education />
    </main>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import Navbar from './components/layout/Navbar.vue'
import Hero from './components/sections/Hero.vue'
import Experience from './components/sections/Experience.vue'
import Projects from './components/sections/Projects.vue'
import Expertise from './components/sections/Expertise.vue'
import Education from './components/sections/Education.vue'
import Footer from './components/layout/Footer.vue'
</script>
