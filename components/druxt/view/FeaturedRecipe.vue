<!-- The "Featured recipe" view: one recipe, in the hero view mode, which
     components/druxt/entity/node/recipe/Hero.vue draws from edge to edge. -->
<template>
  <div>
    <slot name="results" />
  </div>
</template>

<script>
import { DruxtViewsViewMixin } from 'druxt-views'

export default {
  mixins: [DruxtViewsViewMixin],
  inheritAttrs: false,
}
</script>
