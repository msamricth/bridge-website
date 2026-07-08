<script setup>
import { ref } from 'vue'

const isOpen = ref(false)

const links = [
  { label: 'How it Works', href: '#how-it-works' },
  { label: 'Who It\'s For', href: '#who-its-for' },
  { label: 'Our Approach', href: '#our-approach' },
  { label: 'Early Access', href: '#early-access' }
]

const closeMenu = () => {
  isOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-40 border-b border-primary-800/70 bg-primary-700/95 text-secondary-100 backdrop-blur">
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
      <a href="#top" class="font-heading text-2xl font-bold tracking-wide">Circle CRM</a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-semibold uppercase tracking-wide text-secondary-100 transition hover:text-highlight"
        >
          {{ link.label }}
        </a>
      </nav>

      <button
        type="button"
        class="inline-flex items-center rounded-full border border-secondary-200/40 px-3 py-2 text-xs font-bold uppercase tracking-wider md:hidden"
        :aria-expanded="isOpen"
        aria-controls="mobile-nav"
        @click="isOpen = !isOpen"
      >
        Menu
      </button>
    </div>

    <nav
      id="mobile-nav"
      v-show="isOpen"
      class="border-t border-primary-800 bg-primary-700 px-4 py-3 md:hidden"
      aria-label="Mobile navigation"
    >
      <ul class="grid gap-2">
        <li v-for="link in links" :key="`mobile-${link.href}`">
          <a
            :href="link.href"
            class="block rounded-xl bg-primary-600 px-3 py-2 text-sm font-semibold uppercase tracking-wide text-secondary-100"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>
