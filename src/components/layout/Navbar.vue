<template>
  <!--
    القائمة العلوية: تتغير خلفيتها وارتفاعها بناءً على موضع التمرير (y)
  -->
  <header
    :class="[
      'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
      y > 20
        ? 'bg-white/85 backdrop-blur-lg border-b border-gray-200 shadow-sm py-3'
        : 'bg-transparent py-5'
    ]"
  >
    <div class="mx-auto flex max-w-6xl items-center justify-between px-6">

      <!-- الشعار / الهوية -->
      <a href="#" class="group flex items-center gap-2">
        <div class="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white transition-transform duration-300 group-hover:rotate-12 group-hover:scale-110 shadow-sm">
          <Terminal class="h-4 w-4" />
        </div>
        <span class="text-xl font-bold tracking-tight text-primary">AZA<span class="text-accent">.</span></span>
      </a>

      <!-- الروابط للشاشات الكبيرة (Desktop) -->
      <nav class="hidden md:flex items-center gap-8 text-sm font-medium text-gray-600">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="relative group py-1 text-gray-600 hover:text-primary transition-colors"
        >
          {{ link.name }}
          <!-- خط سفلي يتحرك عند الـ Hover -->
          <span class="absolute -bottom-1 left-0 h-0.5 w-0 bg-accent transition-all duration-300 group-hover:w-full"></span>
        </a>
      </nav>

      <!-- الأزرار والقائمة الجانبية -->
      <div class="flex items-center gap-4">
        <!-- زر التواصل للشاشات الكبيرة -->
        <a
          href="mailto:ahmed.almabhoh.21@gmail.com"
          class="hidden md:inline-flex h-10 items-center justify-center rounded-lg bg-primary px-5 text-sm font-medium text-white shadow-sm transition-all hover:bg-gray-800 hover:-translate-y-0.5 hover:shadow-md"
        >
          Let's Talk
        </a>

        <!-- زر الموبايل (Hamburger Toggle) -->
        <button
          @click="isMenuOpen = !isMenuOpen"
          class="md:hidden flex items-center justify-center p-2 text-gray-600 hover:text-primary transition-colors focus:outline-none"
          aria-label="Toggle Menu"
        >
          <Menu v-if="!isMenuOpen" class="h-6 w-6 transition-transform" />
          <X v-else class="h-6 w-6 transition-transform rotate-90" />
        </button>
      </div>
    </div>

    <!-- قائمة الموبايل المنسدلة -->
    <transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="opacity-0 -translate-y-4"
      enter-to-class="opacity-100 translate-y-0"
      leave-active-class="transition duration-150 ease-in"
      leave-from-class="opacity-100 translate-y-0"
      leave-to-class="opacity-0 -translate-y-4"
    >
      <div v-if="isMenuOpen" class="absolute top-full left-0 w-full bg-white border-b border-gray-100 shadow-lg md:hidden">
        <nav class="flex flex-col p-4 space-y-2">
          <a
            v-for="link in navLinks"
            :key="link.name"
            :href="link.href"
            @click="isMenuOpen = false"
            class="block rounded-lg px-4 py-3 text-base font-medium text-gray-600 hover:bg-gray-50 hover:text-accent transition-colors"
          >
            {{ link.name }}
          </a>
          <a
            href="mailto:ahmed.almabhoh.21@gmail.com"
            @click="isMenuOpen = false"
            class="mt-4 block w-full rounded-lg bg-primary px-4 py-3 text-center text-base font-medium text-white transition-colors hover:bg-gray-800"
          >
            Let's Talk
          </a>
        </nav>
      </div>
    </transition>
  </header>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { useWindowScroll } from '@vueuse/core'
import { Terminal, Menu, X } from 'lucide-vue-next'

// التقاط قيمة النزول بالصفحة (Scroll Y)
const { y } = useWindowScroll()

// حالة قائمة الموبايل
const isMenuOpen = ref(false)

// مصفوفة الروابط لتسهيل الصيانة والتعديل
const navLinks = [
  { name: 'Experience', href: '#experience' },
  { name: 'Architecture', href: '#projects' },
  { name: 'Expertise', href: '#skills' }
]
</script>
