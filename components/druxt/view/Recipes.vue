<!-- The "Recipes" view, in each of its displays: every recipe on the recipes
     page, and the latest four on the front page. Druxt Views draws each row
     as the node in the display's view mode, here a card. -->
<template>
  <div>
    <DruxtExampleNote
      class="mb-6"
      :match="`/jsonapi/views/recipes/${display.id}`"
      file="components/druxt/view/Recipes.vue"
      body="This list is a view in Drupal, which chooses the recipes and their order. Druxt View asks for its results in one request, and Druxt Entity draws each recipe as a card. This file only lays them out."
    />
    <div class="grid gap-6" :class="columns">
      <slot name="results" />
    </div>
    <div class="mt-8 empty:hidden">
      <slot name="pager" />
    </div>
  </div>
</template>

<script>
import view from '~/mixins/view'

export default {
  mixins: [view],
  props: {
    display: { type: Object, default: () => ({}) },
  },
}
</script>
