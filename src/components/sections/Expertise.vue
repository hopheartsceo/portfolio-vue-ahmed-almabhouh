<template>
  <section id="skills" class="relative w-full bg-slate-50/50 border-y border-gray-100">
    <div class="mx-auto max-w-6xl px-6 py-24">

      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="h-px w-8 bg-accent"></div>
            <span class="text-sm font-bold uppercase tracking-widest text-accent">Core Competencies</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">Technical Arsenal</h2>
          <p class="mt-3 text-gray-500 max-w-2xl text-lg">
            A robust ecosystem of tools and frameworks mastered over years of engineering scalable multi-tenant platforms.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div
          v-for="(category, index) in skills"
          :key="index"
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: index * 150 } }"
          class="group relative rounded-2xl bg-white border border-gray-100 p-8 shadow-sm transition-all duration-500 hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/40"
        >
          <div class="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-accent/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

          <div class="flex items-center gap-4 mb-8">
            <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400 group-hover:bg-primary group-hover:text-white transition-all duration-500">
              <component :is="category.icon" class="h-6 w-6" />
            </div>
            <h3 class="text-xl font-bold text-primary group-hover:text-accent transition-colors">
              {{ category.name }}
            </h3>
          </div>

          <ul class="space-y-4">
            <li v-for="skill in category.items" :key="skill" class="flex items-start text-gray-600 group/item">
              <CheckCircle2 class="mr-3 mt-0.5 h-5 w-5 shrink-0 text-gray-300 group-hover/item:text-accent transition-colors" />
              <span class="font-medium text-sm leading-relaxed">{{ skill }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div
        v-motion
        :initial="{ opacity: 0, scale: 0.95 }"
        :visibleOnce="{ opacity: 1, scale: 1, transition: { duration: 600, delay: 600 } }"
        class="mt-12 relative overflow-hidden rounded-2xl bg-primary border border-gray-800 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 group"
      >
        <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMzMzMiLz48L3N2Zz4=')] opacity-20" style="background-size: 20px 20px;"></div>
        <div class="absolute -right-20 -top-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl group-hover:bg-accent/30 transition-colors duration-700 pointer-events-none"></div>

        <div class="relative z-10 flex-1">
          <div class="flex items-center gap-3 mb-3">
            <span class="flex h-2.5 w-2.5 rounded-full bg-accent animate-pulse"></span>
            <span class="text-xs font-bold uppercase tracking-widest text-accent">Current Focus</span>
          </div>
          <h3 class="text-2xl font-bold text-white mb-2">Artificial Intelligence & Machine Learning</h3>
          <p class="text-gray-400 text-sm md:text-base max-w-2xl leading-relaxed">
            Actively integrating intelligent agents and data-driven solutions into backend systems to enhance automation, scalability, and decision-making capabilities.
          </p>
        </div>

        <div class="relative z-10 shrink-0">
          <div class="flex items-center justify-center h-16 w-16 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-sm text-accent group-hover:scale-110 group-hover:rotate-6 transition-transform duration-500">
            <BrainCircuit class="h-8 w-8" />
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ServerCog, Cloud, Database, CheckCircle2, BrainCircuit } from 'lucide-vue-next'

const skills = ref([
  {
    name: 'Backend Architecture',
    icon: ServerCog,
    items: [
      'Laravel Ecosystem (Filament, Nova)',
      'Node.js & NestJS Frameworks',
      'Microservices & RESTful APIs',
      'Next JS & Vue JS Integrations'
    ]
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    items: [
      'AWS & DigitalOcean Infrastructure',
      'Docker Containerization',
      'Linux Server Administration & Nginx',
      'CI/CD Pipelines (GitHub Actions)'
    ]
  },
  {
    name: 'Data & Message Brokers',
    icon: Database,
    items: [
      'Redis / Horizon Caching & Queues',
      'Kafka & RabbitMQ Event Streaming',
      'PostgreSQL, MySQL & Oracle SQL',
      'Database Query Optimization'
    ]
  }
])
</script>
