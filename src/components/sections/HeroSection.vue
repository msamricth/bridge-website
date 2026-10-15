<template>
  <section id="top" class="bg-plum text-cream w-full overflow-clip">
    <div class="mx-auto max-w-7xl px-4 md:px-8 pb-8">
      <h1 class="js-hero-headline font-heading text-4xl font-bold text-cream pt-6 relative z-10">
        Organizing infrastructure<br />
        built for <span class="text-coral">movements</span>, not markets.
      </h1>

      <div class="mt-6 relative w-full">
        <div class="relative min-h-[320px] md:min-h-[400px] lg:w-3/5 xl:w-1/2 z-10">
          <svg-hero-shape class="svg-hero-shape pointer-events-none absolute lg:left-0 -top-5 z-0 w-[160%] md:w-[120%] -inset-x-30 md:-inset-x-20 lg:w-full" />

          <div class="js-hero-intro relative z-10 flex flex-col justify-between h-full text-center lg:text-left">
            <p class="js-hero-copy max-w-[500px] text-xl mx-auto text-plum/90 px-6 pt-6 lg:pt-10 md:mb-8 lg:mb-12">
              Circle is organizing infrastructure for grassroots organizations, coalitions, and networks that have outgrown spreadsheets and disconnected tools. Built around relationships, coordination, and the way organizing actually works.
            </p>
<div>
            <div class="js-hero-ctas mt-8 flex items-center gap-3 md:gap-4 flex-wrap justify-center">
              <PrimaryButton href="#early-access" label="Request Early Access" tone="primary" aria-label="Request Early Access" size="medium" />
              <PrimaryButton :colors="{background:'fill-cream', text: 'text-plum'}" href="#how-it-works" label="How It Works" tone="secondary" aria-label="How It Works" size="medium" />
            </div>

            <p class="mt-4 text-sm text-plum font-semibold md:text-base text-center">Currently building our pilot cohort of 5–10 organizations.</p>
          </div>
          </div>
        </div>

          <img
            class="absolute z-1 right-0 bottom-10 lg:-bottom-10 min-w-[120%] max-lg:-inset-x-10 lg:min-w-[80%] lg:-right-50 object-cover"
            src="../../assets/hero-image.png"
            alt="Community organizers marching with signs"
            loading="lazy"
          />
      </div>
    </div>
  </section>
</template>

<script setup>
import PrimaryButton from '../buttons/PrimaryButton.vue'
import SvgHeroShape from '../svgs/HeroShape.vue'
</script>
