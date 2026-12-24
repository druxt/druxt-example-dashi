<!-- The search view's one exposed filter, its keywords, as a search box.
     Druxt Views takes the words when the form is sent, asks Drupal for the
     view's rows again and writes the words into the page's address. -->
<template>
  <form role="search" class="flex max-w-xl gap-2" @submit.prevent="model = keywords">
    <label :for="id" class="sr-only">Search recipes and articles</label>
    <input
      :id="id"
      v-model="keywords"
      type="search"
      :placeholder="(filter.expose || {}).placeholder"
      :maxlength="(filter.expose || {}).value_maxlength || undefined"
      class="min-w-0 flex-1 rounded-full border border-line bg-background px-5 py-3 placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
    />
    <button
      type="submit"
      class="rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground hover:bg-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
    >
      Search
    </button>
  </form>
</template>

<script>
import { DruxtViewsFilterMixin } from 'druxt-views'

export default {
  // The mixin gives the wrapper `model`, and tells Druxt Views when it
  // changes.
  mixins: [DruxtViewsFilterMixin],
  data: ({ value }) => ({ keywords: value || '' }),
  computed: {
    id: ({ filter }) => `search-${(filter.expose || {}).identifier || 'keywords'}`,
  },
  watch: {
    // The words can change with the page's address, as when a link goes back to
    // the search page with none. The same value back again emits nothing.
    value(words) {
      this.model = words
      this.keywords = words || ''
    },
  },
}
</script>
