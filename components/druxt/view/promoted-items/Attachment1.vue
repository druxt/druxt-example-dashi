<!-- The promoted recipes, the display attached to "Promoted items". -->
<template>
  <div class="grid h-full gap-6 sm:grid-cols-2">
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
