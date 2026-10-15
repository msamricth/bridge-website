<template>
  <section id="our-approach" class="bg-black px-4 py-16 text-cream md:px-8 md:py-20">
    <div class="mx-auto w-full max-w-7xl text-center">
      <h2 class="section-title text-yellow">What Makes It Different</h2>
      <p class="mx-auto mt-6 max-w-3xl text-sm leading-relaxed text-yellow">
        Most organizing tools were built for something else first. Circle wasn’t. It starts with how movements actually
        work: through relationships, shared knowledge, collective learning, and strategies that change as conditions
        change.
      </p>

      <div class="mt-10 grid items-start gap-4 text-left md:grid-cols-2 lg:grid-cols-4">
        <article v-for="card in cards" :key="card.title" class="js-reveal rounded-lg bg-yellow p-4 text-black">
          <div class="border-t-4 border-black pt-3">
            <h3 class="font-heading text-lg font-bold leading-tight">{{ card.title }}</h3>
            <p class="mt-3 text-xs leading-relaxed md:text-sm">{{ card.copy }}</p>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    title: 'Built for movements from the start',
    copy: 'Not a sales tool adapted for organizing. Circle is designed around how movements build relationships, coordinate, learn, and build power.'
  },
  {
    title: 'More than software',
    copy: 'Circle combines technology with hands-on support and shared learning—so the tool grows alongside your organization and your work.'
  },
  {
    title: 'Shaped by the people who use it',
    copy: 'Organizations using Circle help determine what gets built, what matters, and how the infrastructure evolves.'
  },
  {
    title: 'Your knowledge stays yours',
    copy: 'Your data and organizational knowledge are movement assets, not raw material for someone else’s business model.'
  }
]
</script>
