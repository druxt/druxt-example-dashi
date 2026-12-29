<!-- The "Promoted items" view on the front page: one promoted article, and
     beside it the two promoted recipes, which are a second display of the
     view attached after the first. -->
<template>
  <div class="grid items-stretch gap-6 pt-10 lg:grid-cols-3">
    <div class="grid">
      <slot name="results" />
    </div>
    <!-- Druxt puts an element of its own around the attached display, which
         takes the column's height here so the cards line up. -->
    <div class="lg:col-span-2 [&>div]:h-full">
      <slot name="attachments_after" />
    </div>
  </div>
</template>

<script>
import { DruxtViewsViewMixin } from 'druxt-views'

export default {
  mixins: [DruxtViewsViewMixin],
  inheritAttrs: false,
}
</script>
