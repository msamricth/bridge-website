<template>
  <section id="early-access" class="bg-primary-700 px-4 py-16 text-secondary-100 md:px-8 md:py-20">
    <div class="mx-auto w-full max-w-7xl rounded-[2rem] bg-primary-600 p-8 shadow-2xl shadow-primary-900/40 md:p-12">
      <h2 class="section-title text-white">Join the founding cohort.</h2>
      <p class="mt-4 max-w-4xl text-lg text-secondary-100/90">
        We’re working with 5–10 organizations to shape the product and governance model together. Pilot participants get
        hands-on support, a voice in how Circle develops, and infrastructure that’s built with them, not for them.
      </p>

      <div class="mt-8 flex flex-wrap gap-2 md:gap-3">
        <PrimaryButton
          href="mailto:organizer@domain.com?subject=Circle%20CRM%20Early%20Access"
          label="Apply for Early Access"
          tone="primary"
          aria-label="Apply for Early Access"
        />
        <PrimaryButton
          href="mailto:organizer@domain.com?subject=Schedule%20a%20Conversation"
          label="Schedule a Conversation"
          tone="secondary"
          aria-label="Schedule a Conversation"
        />
      </div>

      <p class="mt-5 text-sm text-secondary-200">Pilot organizations help define what Circle becomes. No cost to participate in the founding cohort.</p>
    </div>
  </section>
</template>

<script setup>
import PrimaryButton from '../buttons/PrimaryButton.vue'
</script>
