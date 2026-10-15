<template>
  <section class="bg-cream px-4 py-16 md:px-8 md:py-20">
    <div class="mx-auto w-full max-w-7xl text-center">
      <h2 class="section-title text-plum">The Problem</h2>
      <p class="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-black md:text-base">
        Movements do complex, relational work using infrastructure that was built for markets. Most tools assume linear
        pipelines, individual transactions, and static data. Organizing is networked, relational, constantly shifting,
        and built on trust.
      </p>

      <div class="mx-auto mt-10 grid max-w-3xl gap-4 text-left md:grid-cols-2">
        <article v-for="card in cards" :key="card.title" class="js-reveal rounded-xl bg-plum p-5 text-cream">
          <div class="border-l-4 border-cream pl-4">
            <h3 class="font-main text-sm font-bold uppercase tracking-wide">{{ card.title }}</h3>
            <ul class="mt-2 space-y-1 text-xs leading-relaxed md:text-sm">
              <li v-for="item in card.items" :key="item">{{ item }}</li>
            </ul>
          </div>
        </article>
      </div>

      <div class="js-reveal mx-auto mt-4 max-w-3xl rounded-xl bg-plum px-6 py-8 text-center text-cream">
        <p class="text-sm font-bold md:text-base">Movements don’t need better dashboards.</p>
        <p class="mt-4 text-sm font-bold md:text-base">They need infrastructure that understands how power actually moves.</p>
      </div>
    </div>
  </section>
</template>

<script setup>
const cards = [
  {
    title: 'What Tools Assume',
    items: ['Linear pipelines', 'Individual contacts', 'Transactions over relationships', 'Static data']
  },
  {
    title: 'What This Looks Like In Practice',
    items: [
      'Relationships tracked across multiple spreadsheets',
      'Context lost when staff turn over',
      'No clear view of networks or power',
      'Constant manual work to keep things updated'
    ]
  },
  {
    title: 'What Organizing Actually Is',
    items: ['Networked', 'Relational', 'Constantly shifting', 'Context-dependent']
  },
  {
    title: 'What It Costs',
    items: ['Lost coordination', 'Missed opportunities', 'Slower response in key moments', 'Weakened collective power']
  }
]
</script>
