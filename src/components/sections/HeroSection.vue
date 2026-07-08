<template>
  <section id="top" class="bg-primary-700 text-secondary-100">
    <div class="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 md:grid-cols-12 md:items-center md:px-8 md:py-20">
      <div class="md:col-span-6">
        <p class="js-hero-kicker mb-4 inline-flex rounded-full bg-accent/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-highlight">
          Circle CRM
        </p>
        <h1 class="js-hero-headline font-heading text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
          Organizing infrastructure built for movements, not markets.
        </h1>
        <p class="js-hero-copy mt-6 max-w-2xl text-lg text-secondary-100/90">
          Purpose-built organizing tech for grassroots organizations, coalitions &amp; networks that are done with managing
          their work in spreadsheets, and want a tool that supports how they actually work.
        </p>

        <div class="js-hero-ctas mt-8 flex flex-wrap gap-2 md:gap-3">
          <PrimaryButton href="#early-access" label="Request Early Access" tone="primary" aria-label="Request Early Access" />
          <PrimaryButton href="#how-it-works" label="How It Works" tone="secondary" aria-label="How It Works" />
        </div>

        <p class="mt-4 text-sm text-secondary-200">Currently building our pilot cohort of 5–10 organizations.</p>
      </div>

      <div class="md:col-span-6">
        <div class="rounded-4xl bg-accent p-3 shadow-2xl shadow-primary-900/40">
          <!-- Replace this image with your final movement/protest/community organizing hero image -->
          <img
            class="h-[300px] w-full rounded-3xl object-cover md:h-[420px]"
            src="https://images.unsplash.com/photo-1568940525620-3e9125f89f9f?auto=format&fit=crop&w=1400&q=80"
            alt="Community organizers marching with signs"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import PrimaryButton from '../buttons/PrimaryButton.vue'
</script>
