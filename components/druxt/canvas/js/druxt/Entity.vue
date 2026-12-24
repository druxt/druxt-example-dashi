<!-- A code component, "Druxt entity": one of Drupal's entities, by its type
     and id, drawn by Druxt's own entity component in the view mode an editor
     chose. The page in the recording shows a recipe as a teaser, which
     components/druxt/entity/node/Teaser.vue draws. -->
<template>
  <div v-if="uuid" class="page-width my-8">
    <DruxtEntity :type="`${entityType}--${bundle}`" :uuid="uuid" :mode="viewMode" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    bundle: { type: String, default: '' },
    entityType: { type: String, default: 'node' },
    uuid: { type: String, default: '' },
    viewMode: { type: String, default: 'default' },
  },
}
</script>
