<!-- The featured recipe, across the top of the front page and the recipes
     page: its picture beside its title, with a link to the recipe. -->
<template>
  <article class="bg-secondary text-secondary-foreground">
    <div class="page-width grid items-center gap-8 py-10 md:grid-cols-2 md:py-14">
      <div class="flex flex-col items-start gap-4">
        <p class="text-xs font-semibold uppercase tracking-widest text-accent">Featured recipe</p>
        <h2 class="font-serif text-4xl font-semibold leading-tight tracking-tight lg:text-5xl">{{ title }}</h2>
        <p v-if="summary" class="line-clamp-4 text-lg leading-relaxed text-white/90">{{ summary }}</p>
        <p v-if="difficulty" class="rounded-full border border-white/40 px-3 py-1 text-sm">{{ difficulty }}</p>
        <NuxtLink
          :to="to"
          class="mt-2 rounded-full bg-accent px-6 py-3 font-semibold text-accent-foreground hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          :aria-label="`View recipe: ${title}`"
          >View recipe</NuxtLink
        >
      </div>
      <img
        v-if="image"
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        class="aspect-[4/3] w-full rounded-3xl object-cover shadow-lg"
      />
    </div>
  </article>
</template>

<script>
import node from '~/mixins/node'

export default {
  mixins: [node],
}
</script>
