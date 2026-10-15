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
  <header class="sticky top-0 z-40 border-b border-plum/70 bg-plum text-cream backdrop-blur">
    <div class="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
      <a href="#top" class="font-heading text-2xl font-bold tracking-wide">Circle CRM</a>

      <nav class="hidden items-center gap-8 md:flex" aria-label="Main navigation">
        <a
          v-for="link in links"
          :key="link.href"
          :href="link.href"
          class="text-sm font-semibold uppercase tracking-wide text-cream transition hover:text-yellow"
        >
          {{ link.label }}
        </a>
      </nav>

      <button
        type="button"
        class="hamburger hamburger--elastic md:hidden!"
        :class="{ 'is-active': isOpen }"
        :aria-expanded="isOpen"
        aria-controls="mobile-nav"
        :aria-label="isOpen ? 'Close navigation menu' : 'Open navigation menu'"
        @click="isOpen = !isOpen"
      >
        <span class="hamburger-box">
          <span class="hamburger-inner" />
        </span>
        <span class="sr-only">Menu</span>
      </button>
    </div>

    <nav
      id="mobile-nav"
      v-show="isOpen"
      class="border-t border-plum bg-plum px-4 py-3 md:hidden absolute top-full left-0 w-full z-30"
      aria-label="Mobile navigation"
    >
      <ul class="grid gap-2">
        <li v-for="link in links" :key="`mobile-${link.href}`">
          <a
            :href="link.href"
            class="block rounded-xl bg-plum px-3 py-2 text-sm font-semibold uppercase tracking-wide text-cream"
            @click="closeMenu"
          >
            {{ link.label }}
          </a>
        </li>
      </ul>
    </nav>
  </header>
</template>

<style scoped>
.hamburger {
  padding: 0.75rem;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  transition: transform 0.15s linear;
}

.hamburger:hover {
  transform: translateY(-1px);
}

.hamburger-box {
  width: 24px;
  height: 24px;
  display: inline-block;
  position: relative;
}

.hamburger-inner,
.hamburger-inner::before,
.hamburger-inner::after {
  width: 24px;
  height: 2px;
  background-color: currentColor;
  border-radius: 9999px;
  position: absolute;
  transition-property: transform;
  transition-duration: 0.15s;
  transition-timing-function: ease;
}

.hamburger-inner {
  top: 2px;
  display: block;
  transition-duration: 0.275s;
  transition-timing-function: cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.hamburger-inner::before,
.hamburger-inner::after {
  content: '';
  display: block;
}

.hamburger-inner::before {
  top: 8px;
  transition: opacity 0.125s 0.275s ease;
}

.hamburger-inner::after {
  top: 16px;
  transition: transform 0.275s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

.hamburger--elastic.is-active .hamburger-inner {
  transform: translate3d(0, 8px, 0) rotate(135deg);
  transition-delay: 0.075s;
}

.hamburger--elastic.is-active .hamburger-inner::before {
  opacity: 0;
  transition-delay: 0s;
}

.hamburger--elastic.is-active .hamburger-inner::after {
  transform: translate3d(0, -16px, 0) rotate(-270deg);
  transition-delay: 0.075s;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}
</style>
