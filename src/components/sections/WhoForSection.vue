<template>
  <section id="who-its-for" class="bg-yellow px-4 py-16 text-black md:px-8 md:py-20">
    <div class="mx-auto w-full max-w-5xl text-center">
      <h2 class="section-title text-black">Built for organizations doing real work.</h2>
      <p class="mt-6 text-sm text-black md:text-base">Circle is designed for:</p>

      <div class="mt-6 grid gap-3 text-left md:grid-cols-2">
        <span
          v-for="audience in audiences"
          :key="audience"
          class="js-reveal rounded-md border-l-4 border-yellow bg-black px-3 py-1 font-heading text-lg font-bold text-yellow md:text-xl"
        >
          {{ audience }}
        </span>
      </div>

      <p class="mx-auto mt-8 max-w-xl text-sm font-bold text-black md:text-base">
        If your work depends on relationships, trust, and coordination across people and organizations, this is for you.
      </p>
    </div>
  </section>
</template>

<script setup>
const audiences = [
  'Basebuilding Organizations',
  'Political education organizations',
  'Advocacy & Policy Groups',
  'Coalitions and Conveners',
  'Movement Networks',
  'Orgs scaling beyond spreadsheets'
]
</script>
