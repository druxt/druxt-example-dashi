<!--
  A recipe or an article in a list: its picture, what it is, its title and a
  few words about it. The whole card is one link, made by stretching the
  title's link over it.

  TRY IT
  Swap the line that holds {{ kind }} below, the - line for the + line:
    - <p class="text-xs font-semibold uppercase tracking-widest text-primary">{{ kind }}</p>
    + <p class="text-xs font-semibold uppercase italic tracking-widest text-secondary">{{ kind }}</p>
  and save. The word above every card's title turns green and slants.

  HOW IT WORKS
  The classes are Tailwind's utilities. Tailwind reads this file as you save
  and writes the CSS for the classes it finds in it. `text-secondary` is a
  colour from tailwind.config.js.

  Drupal lists recipes and articles with views. Druxt Views draws each row as
  the node in the view mode the view names, through a wrapper such as
  components/druxt/entity/node/Card.vue, and each of those uses this card.
-->
<template>
  <article
    class="group relative flex h-full overflow-hidden rounded-2xl border border-line bg-card text-card-foreground shadow-sm transition-shadow focus-within:ring-2 focus-within:ring-primary hover:shadow-md"
    :class="horizontal ? 'flex-col sm:flex-row' : 'flex-col'"
  >
    <div v-if="image" class="shrink-0 overflow-hidden bg-muted" :class="horizontal ? 'sm:w-72' : ''">
      <img
        :src="image.src"
        :alt="image.alt"
        :width="image.width"
        :height="image.height"
        loading="lazy"
        class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        :class="horizontal ? 'aspect-video sm:aspect-auto' : 'aspect-[3/2]'"
      />
    </div>
    <div class="flex flex-1 flex-col gap-2 p-5">
      <p class="text-xs font-semibold uppercase tracking-widest text-primary">{{ kind }}</p>
      <component :is="`h${level}`" class="font-serif font-semibold leading-snug" :class="large ? 'text-2xl sm:text-3xl' : 'text-xl'">
        <NuxtLink :to="to" class="after:absolute after:inset-0 focus:outline-none">{{ title }}</NuxtLink>
      </component>
      <p v-if="summary" class="text-sm leading-relaxed text-muted-foreground" :class="large ? 'line-clamp-4' : 'line-clamp-3'">
        {{ summary }}
      </p>
    </div>
  </article>
</template>

<script>
export default {
  props: {
    horizontal: { type: Boolean, default: false },
    image: { type: Object, default: null },
    kind: { type: String, default: '' },
    large: { type: Boolean, default: false },
    level: { type: Number, default: 3 },
    summary: { type: String, default: '' },
    title: { type: String, default: '' },
    to: { type: String, default: '/' },
  },
}
</script>
