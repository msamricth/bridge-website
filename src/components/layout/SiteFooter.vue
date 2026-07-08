<template>
  <footer class="border-t border-primary-900/20 bg-cream px-4 py-10 md:px-8">
    <div class="mx-auto flex w-full max-w-7xl flex-col gap-3 text-sm text-slate-700 md:flex-row md:items-center md:justify-between">
      <div>
        <p class="font-heading text-xl font-bold text-primary-700">Circle CRM</p>
        <p>Democratically governed infrastructure for collective power.</p>
      </div>
      <PrimaryButton
        href="mailto:organizer@domain.com"
        label="Email Organizers"
        tone="ink"
        aria-label="Email organizers"
      />
    </div>
  </footer>
</template>

<script setup>
import PrimaryButton from '../buttons/PrimaryButton.vue'
</script>
