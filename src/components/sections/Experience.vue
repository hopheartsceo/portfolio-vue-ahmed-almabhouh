<template>
  <section id="experience" class="relative w-full bg-slate-50/50 border-y border-gray-100">
    <div class="mx-auto max-w-6xl px-6 py-24">

      <!-- عنوان القسم -->
      <div
        v-motion
        :initial="{ opacity: 0, y: 30 }"
        :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 600 } }"
        class="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <div class="flex items-center gap-3 mb-3">
            <div class="h-px w-8 bg-accent"></div>
            <span class="text-sm font-bold uppercase tracking-widest text-accent">Career Timeline</span>
          </div>
          <h2 class="text-3xl md:text-4xl font-extrabold tracking-tight text-primary">Professional Journey</h2>
          <p class="mt-3 text-gray-500 max-w-2xl text-lg">
            A track record of architecting high-availability platforms, optimizing backend performance, and leading SaaS delivery.
          </p>
        </div>
      </div>

      <!-- الخط الزمني (Timeline) -->
      <div class="relative before:absolute before:inset-y-0 before:left-[28px] md:before:left-[50%] before:ml-[1px] md:before:-ml-[1px] before:w-[2px] before:bg-gradient-to-b before:from-gray-100 before:via-gray-200 before:to-transparent space-y-12">

        <div
          v-for="(job, index) in experiences"
          :key="index"
          v-motion
          :initial="{ opacity: 0, y: 40 }"
          :visibleOnce="{ opacity: 1, y: 0, transition: { duration: 700, delay: index * 150 } }"
          class="relative flex flex-col md:flex-row justify-between items-center w-full group"
          :class="index % 2 === 0 ? 'md:flex-row-reverse' : ''"
        >

          <!-- النقطة المركزية -->
          <div class="absolute left-0 md:left-1/2 w-14 h-14 rounded-full bg-white border-[3px] border-gray-100 shadow-sm flex items-center justify-center -translate-x-0 md:-translate-x-1/2 z-10 transition-all duration-500 group-hover:border-accent group-hover:shadow-accent/20 group-hover:shadow-lg group-hover:scale-110">
            <component :is="job.icon" class="w-5 h-5 text-gray-400 group-hover:text-accent transition-colors duration-500" />
          </div>

          <div class="hidden md:block w-5/12"></div>

          <!-- بطاقة تفاصيل العمل -->
          <div class="w-full md:w-5/12 pl-20 md:pl-0">
            <div class="relative p-7 rounded-2xl bg-white border border-gray-100 shadow-sm transition-all duration-500 group-hover:shadow-xl group-hover:-translate-y-1 overflow-hidden">
              <div class="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>

              <div class="relative z-10">
                <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span class="inline-flex items-center px-3 py-1 rounded-full bg-gray-50 text-xs font-bold text-gray-500 tracking-wide border border-gray-100">
                    {{ job.period }}
                  </span>
                  <span class="text-sm font-bold text-accent">{{ job.company }}</span>
                </div>

                <h3 class="text-xl font-extrabold text-primary mb-4 group-hover:text-accent transition-colors">
                  {{ job.title }}
                </h3>

                <div v-if="job.metric" class="mb-5 p-3 rounded-xl bg-accent/5 border border-accent/10 flex items-start gap-3">
                  <TrendingUp class="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <p class="text-sm font-semibold text-primary leading-snug">{{ job.metric }}</p>
                </div>

                <ul class="space-y-2.5 mb-6">
                  <li v-for="(task, i) in job.tasks" :key="i" class="flex items-start text-gray-600">
                    <CheckCircle2 class="mr-3 mt-1 h-4 w-4 shrink-0 text-gray-300 group-hover:text-accent/60 transition-colors" />
                    <span class="text-sm leading-relaxed">{{ task }}</span>
                  </li>
                </ul>

                <div class="flex flex-wrap gap-2 pt-5 border-t border-gray-50">
                  <span
                    v-for="tech in job.techStack"
                    :key="tech"
                    class="rounded-md bg-white border border-gray-200 px-2.5 py-1 text-xs font-semibold text-gray-500 transition-colors group-hover:border-accent/30 group-hover:text-primary"
                  >
                    {{ tech }}
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { CheckCircle2, TrendingUp, Building2, Briefcase, Database, Cloud } from 'lucide-vue-next'

const experiences = ref([
  {
    period: 'Jan 2025 - Present',
    title: 'CEO & Backend Engineer',
    company: 'WESSAAL',
    icon: Briefcase,
    metric: 'Led product strategy & technical architecture of a multi-tenant enterprise messaging platform.',
    tasks: [
      'Designed scalable Laravel REST APIs with Redis/Horizon queues for asynchronous workflows.',
      'Implemented CI/CD pipelines, system observability, and IaC for repeatable deployments.',
      'Established security by design (rate limiting, audit logging) and multilingual (AR/EN/HE) platform support.'
    ],
    techStack: ['Laravel', 'Node.js', 'Next.js', 'AWS', 'Kafka', 'Redis', 'Docker']
  },
  {
    period: 'Sep 2025 - Present',
    title: 'Backend & DevOps Engineer',
    company: 'Aysal Media',
    icon: Cloud,
    tasks: [
      'Maintained scalable Laravel REST APIs integrated with Redis-based queue systems.',
      'Managed Linux-based cloud infrastructure on DigitalOcean for production deployments.',
      'Configured Nginx web servers, CI/CD pipelines, and improved MySQL caching strategies.'
    ],
    techStack: ['Laravel', 'Node.js', 'DigitalOcean', 'Nginx', 'Cloudflare', 'MySQL']
  },
  {
    period: 'Apr 2023 - Present',
    title: 'Backend Engineer (Consultant)',
    company: 'Otlub Delivery',
    icon: Building2,
    metric: 'Improved ETA prediction accuracy by 23% and reduced timeout errors by 80%.',
    tasks: [
      'Designed scalable Laravel APIs with Redis queue processing for real-time delivery dispatch.',
      'Integrated YaadPay Payment Gateway and Google Maps API for real-time tracking.',
      'Stabilized checkout performance via automated API testing and CI/CD pipelines.'
    ],
    techStack: ['Laravel', 'Redis', 'Google Maps API', 'YaadPay', 'Filament']
  },
  {
    period: 'Jan 2022 - Dec 2024',
    title: 'Backend-Focused Software Engineer',
    company: 'ORBIT Technology',
    icon: Database,
    metric: 'Increased on-time delivery by 70% & reduced production incidents by ~20%.',
    tasks: [
      'Developed Laravel-based RESTful APIs and Livewire/Alpine JS interfaces.',
      'Improved application performance by ~25% through database query optimization.',
      'Translated stakeholder requirements into PRDs and UAT workflows.'
    ],
    techStack: ['Laravel', 'Livewire', 'Alpine JS', 'PHPUnit', 'S3', 'BitBucket']
  }
])
</script>
