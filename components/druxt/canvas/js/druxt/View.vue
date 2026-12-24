<!-- A code component, "Druxt view": one of Drupal's views, by its view and
     display, drawn by Druxt's own view component. -->
<template>
  <div v-if="viewId" class="page-width my-8">
    <DruxtView :view-id="viewId" :display-id="displayId" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    displayId: { type: String, default: 'default' },
    viewId: { type: String, default: '' },
  },
}
</script>
