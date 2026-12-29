<!-- The "Search" view: the search box, which is the view's exposed filter,
     then a card for each result. With no results Druxt Views writes the
     view's own "no results" text in their place.

     The view reads Drupal's search index, which the mock does not have, so
     on the mock every search has no results. -->
<template>
  <div class="flex flex-col gap-8">
    <slot name="filters" />
    <div class="grid gap-6">
      <slot name="results" />
    </div>
    <div class="empty:hidden">
      <slot name="pager" />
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
