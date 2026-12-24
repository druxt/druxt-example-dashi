<!-- The "Recipes" view, in each of its displays: every recipe on the recipes
     page, and the latest four on the front page. Druxt Views draws each row
     as the node in the display's view mode, here a card. -->
<template>
  <div>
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
}
</script>
