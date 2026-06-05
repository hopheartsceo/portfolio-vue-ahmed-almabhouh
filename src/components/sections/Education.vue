<template>
  <section id="education" class="relative w-full bg-white">
    <div class="mx-auto max-w-6xl px-6 py-24">

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div
          v-motion
          :initial="{ opacity: 0, x: -30 }"
          :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 700 } }"
        >
          <div class="flex items-center gap-3 mb-8">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-white shadow-md">
              <GraduationCap class="h-5 w-5" />
            </div>
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-primary">Academic Foundation</h2>
          </div>

          <div class="relative rounded-2xl border border-gray-200 bg-white p-8 md:p-10 shadow-sm transition-all hover:shadow-xl hover:border-accent/30 group">
            <div class="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <GraduationCap class="h-24 w-24 text-primary" />
            </div>

            <div class="relative z-10">
              <span class="inline-flex items-center px-3 py-1 rounded-full bg-gray-50 text-xs font-bold text-gray-500 tracking-wide border border-gray-100 mb-4">
                2018 - 2023
              </span>
              <h3 class="text-2xl font-bold text-primary mb-2">Bachelor of Software Engineering</h3>
              <p class="text-accent font-semibold text-lg mb-6">Al Azhar University - Gaza</p>

              <div class="h-px w-12 bg-gray-200 mb-6 group-hover:w-full group-hover:bg-accent/20 transition-all duration-700"></div>

              <p class="text-gray-600 leading-relaxed text-base">
                Comprehensive focus on architectural foundations, backend engineering principles, software design patterns, and scalable system infrastructure.
              </p>
            </div>
          </div>
        </div>

        <div
          v-motion
          :initial="{ opacity: 0, x: 30 }"
          :visibleOnce="{ opacity: 1, x: 0, transition: { duration: 700, delay: 200 } }"
        >
          <div class="flex items-center gap-3 mb-8">
            <div class="flex h-10 w-10 items-center justify-center rounded-lg bg-accent text-white shadow-md shadow-accent/20">
              <Award class="h-5 w-5" />
            </div>
            <h2 class="text-2xl md:text-3xl font-extrabold tracking-tight text-primary">Specializations</h2>
          </div>

          <div class="space-y-4">
            <div
              v-for="(cert, index) in certifications"
              :key="index"
              class="group flex items-start gap-4 rounded-2xl border border-gray-100 bg-white p-5 hover:border-accent/40 hover:shadow-md transition-all duration-300 hover:-translate-y-1"
            >
              <div class="mt-0.5 flex h-10 w-10 items-center justify-center rounded-xl bg-gray-50 text-gray-400 group-hover:bg-accent/10 group-hover:text-accent transition-colors shrink-0">
                <component :is="cert.icon" class="h-5 w-5" />
              </div>
              <div>
                <h4 class="font-bold text-primary text-base group-hover:text-accent transition-colors">{{ cert.title }}</h4>
                <div class="flex items-center gap-2 mt-1.5">
                  <span class="text-sm font-semibold text-gray-700">{{ cert.issuer }}</span>
                  <span class="w-1 h-1 rounded-full bg-gray-300"></span>
                  <span class="text-xs font-medium text-gray-500 uppercase tracking-wider">{{ cert.date }}</span>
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
import { GraduationCap, Award, Box, BrainCircuit, LineChart, Code2, Sparkles } from 'lucide-vue-next'

const certifications = ref([
  { title: 'Mathematics for Machine Learning and Data Science', issuer: 'Coursera', date: 'Jan 2026 - Present', icon: LineChart },
  { title: 'Master Docker Container', issuer: 'Coursera', date: 'Mar 2026', icon: Box },
  { title: 'Python for Data Science, AI & Development', issuer: 'Coursera', date: 'Dec 2025', icon: Code2 },
  { title: 'Building Intelligence Agents', issuer: 'Coursera', date: 'Dec 2025', icon: BrainCircuit },
  { title: 'AI For Everyone', issuer: 'Coursera', date: 'Dec 2025', icon: Sparkles }
])
</script>
