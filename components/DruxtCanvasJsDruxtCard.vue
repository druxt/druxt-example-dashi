<!-- A code component, "Druxt card". JSON:API sends a code component's
     inputs and not its code, so the site draws it.

     The file is named in full because Nuxt drops a folder's name from a
     component's when the file's name begins with it: druxt/canvas/js/DruxtCard.vue
     would be DruxtCard. -->
<template>
  <article class="page-width my-8">
    <div class="flex flex-col gap-4 rounded-2xl border border-line bg-card p-6">
      <h2 class="font-serif text-2xl font-semibold">{{ title }}</h2>
      <p>{{ body }}</p>
      <slot name="content" />
    </div>
  </article>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    body: { type: String, default: '' },
    title: { type: String, default: '' },
  },
}
</script>
