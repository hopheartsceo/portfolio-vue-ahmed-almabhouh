<template>
  <section class="relative w-full bg-white overflow-hidden">
    <!-- توهج خلفي خفيف واحترافي -->
    <div class="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-3xl opacity-30 pointer-events-none">
      <div class="absolute inset-0 bg-gradient-to-r from-accent/10 to-transparent blur-3xl rounded-full"></div>
    </div>

    <!-- الحاوية المركزية المسؤولة عن التوسيط والـ Padding -->
    <div class="relative z-10 mx-auto max-w-6xl px-6 pt-24 pb-20 md:pt-32 md:pb-28">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">

        <!-- القسم الأيسر: النصوص والبيانات -->
        <div class="lg:col-span-7 space-y-8">
          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600 } }"
            class="inline-flex items-center rounded-full border border-gray-200 bg-white shadow-sm px-4 py-1.5 text-sm font-medium text-gray-600"
          >
            <span class="relative flex h-2 w-2 mr-3">
              <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span class="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            Open to Enterprise Opportunities
          </div>

          <h1
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 100 } }"
            class="text-4xl font-extrabold tracking-tight text-primary sm:text-5xl md:text-6xl leading-tight"
          >
            Ahmed Ziad Almabhouh
          </h1>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 200 } }"
            class="flex flex-col sm:flex-row sm:items-center gap-3 text-lg md:text-xl font-medium text-gray-500"
          >
            <span class="flex items-center gap-2"><Server class="w-5 h-5 text-gray-400" /> SaaS Architect</span>
            <span class="hidden sm:inline text-gray-300">|</span>
            <span class="flex items-center gap-2 text-accent"><Briefcase class="w-5 h-5" /> CEO at WESSAAL</span>
          </div>

          <p
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 300 } }"
            class="text-base md:text-lg leading-relaxed text-gray-600 max-w-2xl"
          >
            Engineering highly available, multi-tenant platforms with over 6 years of expertise. Specializing in the Laravel ecosystem, modern cloud infrastructure, and integrating Artificial Intelligence for scalable backend automation.
          </p>

          <div
            v-motion
            :initial="{ opacity: 0, y: 20 }"
            :enter="{ opacity: 1, y: 0, transition: { duration: 600, delay: 400 } }"
            class="flex flex-wrap items-center gap-4 pt-2"
          >
            <a href="#experience" class="inline-flex h-12 items-center justify-center rounded-lg bg-primary px-8 font-medium text-white transition-all hover:bg-gray-800 hover:shadow-lg hover:-translate-y-0.5">
              <Terminal class="w-5 h-5 mr-2" /> View Architecture
            </a>
            <a href="mailto:ahmed.almabhoh.21@gmail.com" class="inline-flex h-12 items-center justify-center rounded-lg border border-gray-200 bg-white px-8 font-medium text-primary shadow-sm transition-all hover:bg-gray-50 hover:border-gray-300 hover:-translate-y-0.5">
              <Mail class="w-5 h-5 mr-2" /> Let's Talk
            </a>
          </div>
        </div>

        <!-- القسم الأيمن: الصورة -->
        <div
          class="lg:col-span-5 relative mt-12 lg:mt-0"
          v-motion
          :initial="{ opacity: 0, scale: 0.9 }"
          :enter="{ opacity: 1, scale: 1, transition: { duration: 800, delay: 300 } }"
        >
          <div class="relative w-full aspect-[4/5] sm:max-w-sm lg:max-w-md mx-auto">
            <div class="absolute inset-0 bg-gray-50 rounded-[2rem] rotate-3 scale-105 border border-gray-100 transition-transform duration-500 hover:rotate-6"></div>

            <div class="relative w-full h-full rounded-[2rem] overflow-hidden border border-gray-200 bg-white shadow-xl z-10">
              <img
                src="/profile.jpg"
                alt="Ahmed Almabhouh"
                class="w-full h-full object-cover object-top grayscale-[15%] hover:grayscale-0 transition-all duration-700"
              />
            </div>

            <div
              v-motion
              :initial="{ opacity: 0, x: -20 }"
              :enter="{ opacity: 1, x: 0, transition: { duration: 600, delay: 800 } }"
              class="absolute -bottom-6 -left-4 sm:-left-10 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4 z-20 transition-transform hover:-translate-y-1"
            >
              <div class="h-10 w-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                <Activity class="w-5 h-5" />
              </div>
              <div>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Experience</p>
                <p class="text-lg font-bold text-primary">6+ Years</p>
              </div>
            </div>

            <div
              v-motion
              :initial="{ opacity: 0, x: 20 }"
              :enter="{ opacity: 1, x: 0, transition: { duration: 600, delay: 1000 } }"
              class="absolute -top-6 -right-4 sm:-right-8 bg-white p-4 rounded-xl shadow-xl border border-gray-100 flex items-center gap-4 z-20 transition-transform hover:-translate-y-1"
            >
              <div class="h-10 w-10 rounded-full bg-primary/5 flex items-center justify-center text-primary">
                <Cloud class="w-5 h-5" />
              </div>
              <div>
                <p class="text-xs font-bold text-gray-400 uppercase tracking-wider">Cloud Native</p>
                <p class="text-sm font-bold text-primary">AWS & DO</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
import { Server, Briefcase, Terminal, Mail, Activity, Cloud } from 'lucide-vue-next'
</script>
