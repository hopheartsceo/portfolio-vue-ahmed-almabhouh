<template>
  <section id="projects" class="relative w-full bg-white">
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
            <span class="text-sm font-bold uppercase tracking-widest text-accent">System Modules</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">Featured Architecture</h2>
          <p class="mt-3 text-gray-500 max-w-2xl text-lg">
            Production-grade backend systems and APIs designed for high availability, real-time dispatching, and complex enterprise workflows.
          </p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div
          v-for="(project, index) in projects"
          :key="index"
          v-motion
          :initial="{ opacity: 0, y: 30 }"
          :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600, delay: index * 150 } }"
          class="group relative flex flex-col justify-between rounded-2xl border border-gray-200 bg-white p-8 transition-all duration-500 hover:border-accent/50 hover:shadow-2xl hover:shadow-accent/5 hover:-translate-y-2 overflow-hidden"
        >
          <div class="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/5 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>
          <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNFMkU4RjAiLz48L3N2Zz4=')] opacity-0 group-hover:opacity-50 transition-opacity duration-500 pointer-events-none" style="background-size: 20px 20px;"></div>

          <div class="relative z-10">
            <div class="mb-6 flex items-start justify-between">
              <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gray-50 text-gray-400 group-hover:bg-accent group-hover:text-white transition-colors duration-500 shadow-sm">
                <component :is="project.icon" class="h-6 w-6" />
              </div>
              <div class="flex items-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                <a :href="project.liveUrl" target="_blank" aria-label="Live Demo" class="flex h-8 w-8 items-center justify-center rounded-full bg-accent/10 text-accent hover:bg-accent hover:text-white transition-colors">
                  <ExternalLink class="h-4 w-4" />
                </a>
              </div>
            </div>

            <p class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{{ project.type }}</p>
            <h3 class="text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors duration-300">{{ project.title }}</h3>
            <p class="text-gray-600 leading-relaxed text-sm md:text-base mb-6">{{ project.description }}</p>
          </div>

          <div class="relative z-10 mt-auto">
            <div class="flex flex-wrap gap-2 pb-6 border-b border-gray-100">
              <span
                v-for="tech in project.techStack"
                :key="tech"
                class="rounded-md bg-white border border-gray-200 px-3 py-1.5 text-xs font-bold text-gray-500 transition-colors group-hover:border-accent/30 group-hover:text-primary shadow-sm"
              >
                {{ tech }}
              </span>
            </div>

            <div class="pt-5 flex items-center justify-between">
              <a :href="project.liveUrl" target="_blank" class="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-accent transition-colors">
                <ExternalLink class="w-4 h-4" /> View Live System
              </a>
              <a v-if="project.adminUrl" :href="project.adminUrl" target="_blank" class="inline-flex items-center gap-2 text-sm font-semibold text-gray-500 hover:text-primary transition-colors">
                <ShieldCheck class="w-4 h-4" /> Support Portal
              </a>
            </div>
          </div>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { ExternalLink, Anchor, Users, Truck, MapPin, ShieldCheck } from 'lucide-vue-next'

const projects = ref([
  {
    title: 'HAWAT Fisheries & Ports',
    type: 'Maritime Management Platform',
    icon: Anchor,
    description: 'Developed Laravel REST APIs for fisheries operations with Redis queues and DigitalOcean CI/CD deployment.',
    techStack: ['Laravel', 'Redis Queues', 'REST API', 'DigitalOcean', 'CI/CD'],
    liveUrl: 'https://hawat.sa',
    adminUrl: 'https://support.hawat.sa' // رابط الدعم الفني الخاص بهاوات
  },
  {
    title: 'OTime Workforce System',
    type: 'HR & Attendance Management',
    icon: Users,
    description: 'Built Laravel backend APIs for employee attendance and HR workflow management, improving performance through query optimization and caching strategies.',
    techStack: ['Laravel Backend', 'Query Optimization', 'Caching', 'MySQL'],
    liveUrl: 'https://otime.mobile.sa/'
  },
  {
    title: 'Movers Plus Platform',
    type: 'Booking & Removals System',
    icon: Truck,
    description: 'Developed backend APIs for managing moving service bookings, scheduling, and quotation workflows using RESTful architecture.',
    techStack: ['RESTful Architecture', 'Scheduling', 'API Design'],
    liveUrl: 'https://moversplus.co.uk/'
  },
  {
    title: 'Hero Delivery Platform',
    type: 'Real-time Dispatch System',
    icon: MapPin,
    description: 'Designed scalable Laravel APIs with Redis queue processing for real-time delivery dispatch systems. Integrated YaadPay Payment Gateway and Google Maps API.',
    techStack: ['Laravel', 'Redis', 'Google Maps API', 'YaadPay'],
    liveUrl: 'https://hero.delivery'
  }
])
</script>
