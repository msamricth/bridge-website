<template>
  <section id="how-it-works" class="bg-cream px-4 py-16 md:px-8 md:py-20">
    <div class="mx-auto w-full max-w-7xl">
      <h2 class="section-title text-plum">A digital organizer, not just a CRM.</h2>
      <p class="mt-4 text-sm text-black md:text-base">
        Circle is designed around the real workflows of advocacy organizations:
      </p>

      <div class="mt-8 grid items-start gap-4 md:grid-cols-2 lg:grid-cols-5">
        <div v-for="(column, index) in columns" :key="index" class="grid gap-4">
          <article v-for="card in column" :key="card.title" class="js-reveal rounded-xl bg-plum p-4 text-cream">
            <div class="border-t-4 border-cream pt-3">
              <h3 class="font-main text-sm font-bold">{{ card.title }}</h3>
              <p class="mt-3 text-xs leading-relaxed">{{ card.copy }}</p>
            </div>
          </article>
        </div>
      </div>

      <p class="mt-8 text-sm font-bold text-black md:text-base">
        If your work depends on relationships, trust, coordination, and moving resources across people and
        organizations, this is for you.
      </p>
    </div>
  </section>
</template>

<script setup>
const columns = [
  [
    {
      title: 'Relational memory',
      copy: 'Remember who people are, how they’re connected, what they care about, and how those relationships have changed over time.'
    }
  ],
  [
    {
      title: 'Campaign memory',
      copy: 'Keep the history of campaigns, issues, decisions, and lessons accessible beyond the people who happened to be in the room.'
    }
  ],
  [
    {
      title: 'Coalition memory',
      copy: 'Hold onto who knows whom, where trust lives, what partners have committed to, and what you’ve learned from working together.'
    }
  ],
  [
    {
      title: 'Strategic memory',
      copy: 'Capture what you tried, what changed, what worked, and why—so strategy can evolve without starting over.'
    },
    {
      title: 'Organizational memory',
      copy: 'Keep outreach, decisions, context, and learning connected so knowledge doesn’t disappear when staff or roles change.'
    }
  ],
  [
    {
      title: 'Resource memory',
      copy: 'Remember where resources came from, how relationships developed, what was promised, and where opportunities might emerge next.'
    }
  ]
]
</script>
