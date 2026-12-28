<!-- A recipe's own page: its picture, what kind of dish it is, its times,
     then the ingredients beside the method. -->
<template>
  <article>
    <div class="bg-card">
      <div class="page-width flex flex-col gap-6 py-8">
        <DruxtBreadcrumb />
        <DruxtExampleNote
          :match="`/jsonapi/node/recipe/${entity.id}`"
          file="components/druxt/entity/node/recipe/Default.vue"
          body="Druxt Router asked Drupal what is at this address, and Drupal named a recipe. Druxt Entity then asked for it, with its picture, tags and author in the same request, and drew it with this file. The path of the file is the type and the view mode."
        />
        <div class="grid items-start gap-8 md:grid-cols-2">
          <img
            v-if="image"
            :src="image.src"
            :alt="image.alt"
            :width="image.width"
            :height="image.height"
            class="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div class="flex flex-col items-start gap-4">
            <ul v-if="categories.length || tags.length" class="flex flex-wrap gap-2 text-sm" aria-label="Categories and tags">
              <li v-for="name in categories" :key="`category-${name}`" class="rounded-full bg-secondary px-3 py-1 text-secondary-foreground">
                {{ name }}
              </li>
              <li v-for="name in tags" :key="`tag-${name}`" class="rounded-full bg-muted px-3 py-1">{{ name }}</li>
            </ul>
            <h1 class="heading-responsive-4xl font-serif font-semibold tracking-tight">{{ title }}</h1>
            <p v-if="summary" class="font-serif text-xl leading-relaxed text-muted-foreground">{{ summary }}</p>
            <dl class="grid w-full grid-cols-2 gap-4 border-t border-line pt-4 sm:grid-cols-4">
              <div v-for="fact in facts" :key="fact.label">
                <dt class="text-xs font-semibold uppercase tracking-widest text-muted-foreground">{{ fact.label }}</dt>
                <dd class="font-serif text-xl font-semibold">{{ fact.value }}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>

    <div class="page-width grid items-start gap-8 py-10 md:grid-cols-[1fr_2fr]">
      <section class="rounded-3xl bg-card p-6 sm:p-8" aria-labelledby="ingredients">
        <h2 id="ingredients" class="font-serif text-2xl font-semibold">Ingredients</h2>
        <ul class="mt-4 divide-y divide-line">
          <li v-for="(ingredient, index) in ingredients" :key="index" class="py-2">{{ ingredient }}</li>
        </ul>
      </section>
      <section aria-labelledby="directions">
        <h2 id="directions" class="font-serif text-2xl font-semibold">Directions</h2>
        <!-- The field's processed value: Drupal has filtered it through the
             field's text format. -->
        <div class="rich-text mt-4 text-lg" v-html="directions" />
      </section>
    </div>
  </article>
</template>

<script>
import node from '~/mixins/node'
import pageHead from '~/mixins/page-head'

export default {
  mixins: [node, pageHead],
  // What every node's wrapper asks for, and the categories only a recipe has.
  druxt: {
    query: { include: [...node.druxt.query.include, 'field_recipe_category'] },
  },
  computed: {
    /** The recipe's categories, by name. */
    categories() {
      return this.related('field_recipe_category').map((term) => term.attributes.name)
    },
    directions: ({ attributes }) => (attributes.field_content || {}).processed || '',
    ingredients: ({ attributes }) =>
      (attributes.field_ingredients || []).map((ingredient) => ingredient.trim()).filter(Boolean),
  },
}
</script>
