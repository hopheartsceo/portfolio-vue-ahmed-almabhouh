<template>
  <footer class="relative bg-primary overflow-hidden pt-20 pb-10 border-t border-gray-800">
    <!-- خلفية شبكية للفوتر -->
    <div class="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiMxRTI5M0IiLz48L3N2Zz4=')] opacity-30 pointer-events-none" style="background-size: 20px 20px;"></div>

    <div class="relative z-10 mx-auto max-w-6xl px-6">
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

        <!-- العلامة التجارية -->
        <div class="lg:col-span-2">
          <a href="#" class="inline-flex items-center gap-2 mb-6 group">
            <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-accent text-white shadow-lg">
              <Terminal class="h-5 w-5" />
            </div>
            <span class="text-2xl font-bold tracking-tight text-white">AZA<span class="text-accent">.</span></span>
          </a>
          <p class="text-gray-400 leading-relaxed max-w-sm mb-6 text-sm">
            Backend Software Engineer & SaaS Architect. Building secure, scalable, and high-availability digital infrastructure for modern enterprises.
          </p>
          <div class="flex items-center gap-4">
            <a href="https://github.com/hopheartsceo" target="_blank" class="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-white hover:text-primary transition-colors">
              <Github class="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/ahmed-almabhouh/" target="_blank" class="h-10 w-10 flex items-center justify-center rounded-full bg-gray-800 text-gray-400 hover:bg-[#0A66C2] hover:text-white transition-colors">
              <Linkedin class="h-5 w-5" />
            </a>
          </div>
        </div>

        <!-- روابط سريعة -->
        <div>
          <h4 class="text-white font-bold mb-6 tracking-wide">Navigation</h4>
          <ul class="space-y-3 text-sm text-gray-400">
            <li><a href="#experience" class="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight class="h-3 w-3" /> Professional Journey</a></li>
            <li><a href="#projects" class="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight class="h-3 w-3" /> Featured Architecture</a></li>
            <li><a href="#skills" class="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight class="h-3 w-3" /> Technical Arsenal</a></li>
            <li><a href="#education" class="hover:text-accent transition-colors flex items-center gap-2"><ArrowRight class="h-3 w-3" /> Academic Foundation</a></li>
          </ul>
        </div>

        <!-- التواصل -->
        <div>
          <h4 class="text-white font-bold mb-6 tracking-wide">Contact</h4>
          <ul class="space-y-4 text-sm text-gray-400">
            <li>
              <a href="mailto:ahmed.almabhoh.21@gmail.com" class="group flex items-start gap-3 hover:text-white transition-colors">
                <Mail class="h-5 w-5 text-gray-500 group-hover:text-accent transition-colors shrink-0" />
                <span>ahmed.almabhoh.21@gmail.com</span>
              </a>
            </li>
            <li>
              <div class="flex items-start gap-3">
                <Phone class="h-5 w-5 text-gray-500 shrink-0" />
                <span>+972 567077653</span>
              </div>
            </li>
            <li>
              <div class="flex items-start gap-3">
                <MapPin class="h-5 w-5 text-gray-500 shrink-0" />
                <span>Gaza, Palestine</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      <!-- الحقوق -->
      <div class="pt-8 border-t border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4">
        <p class="text-xs text-gray-500">
          &copy; {{ new Date().getFullYear() }} Ahmed Ziad Almabhouh. All rights reserved.
        </p>
        <div class="flex items-center gap-2 text-xs text-gray-500">
          <span>Engineered with</span>
          <span class="text-accent font-bold">Vue 3</span>
          <span>&</span>
          <span class="text-accent font-bold">Tailwind CSS</span>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
import { Terminal, Github, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-vue-next'
</script>
