<script setup>
import { onMounted, onBeforeUnmount, ref } from 'vue'
import SiteHeader from './components/layout/SiteHeader.vue'
import SiteFooter from './components/layout/SiteFooter.vue'
import HeroSection from './components/sections/HeroSection.vue'
import ProblemSection from './components/sections/ProblemSection.vue'
import QuoteBand from './components/sections/QuoteBand.vue'
import HowItWorksSection from './components/sections/HowItWorksSection.vue'
import WhoForSection from './components/sections/WhoForSection.vue'
import DifferenceSection from './components/sections/DifferenceSection.vue'
import FinalCtaSection from './components/sections/FinalCtaSection.vue'
import { useLandingAnimations } from './composables/useLandingAnimations'

const pageRef = ref(null)
let cleanupAnimations = null

onMounted(() => {
  cleanupAnimations = useLandingAnimations(pageRef)
})

onBeforeUnmount(() => {
  if (typeof cleanupAnimations === 'function') cleanupAnimations()
})
</script>

<template>
  <div ref="pageRef" class="min-h-screen bg-cream text-slate-900">
    <SiteHeader />
    <main>
      <HeroSection />
      <ProblemSection />
      <QuoteBand />
      <HowItWorksSection />
      <WhoForSection />
      <DifferenceSection />
      <FinalCtaSection />
    </main>
    <SiteFooter />
  </div>
</template>
