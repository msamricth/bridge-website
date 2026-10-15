<template>
  <section id="early-access" class="bg-cream px-4 py-16 text-black md:px-8 md:py-24">
    <div class="mx-auto w-full max-w-4xl text-center">
      <h2 class="section-title text-black">Join the founding cohort.</h2>
      <p class="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-black md:text-xl">
        We’re working with 5–10 organizations to shape the product and governance model together. Pilot participants get
        hands-on support, a voice in how Circle develops, and infrastructure that’s built with them, not for them.
      </p>

      <div class="mt-10 flex flex-wrap items-center justify-center gap-3 md:gap-4">
        <PrimaryButton
          href="mailto:organizer@domain.com?subject=Circle%20CRM%20Early%20Access"
          label="Apply for Early Access"
          tone="primary"
          :colors="{ background: 'fill-plum', text: 'text-cream' }"
          aria-label="Apply for Early Access"
        />
        <PrimaryButton
          href="mailto:organizer@domain.com?subject=Schedule%20a%20Conversation"
          label="Schedule a Conversation"
          tone="secondary"
          :colors="{ background: 'fill-cream', text: 'text-plum' }"
          aria-label="Schedule a Conversation"
        />
      </div>

      <p class="mx-auto mt-8 max-w-xl text-base font-bold text-black md:text-lg">
        Pilot organizations help define what Circle becomes. No cost to participate in the founding cohort.
      </p>
    </div>
  </section>
</template>

<script setup>
import PrimaryButton from '../buttons/PrimaryButton.vue'
</script>
