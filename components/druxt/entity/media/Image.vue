<!-- A picture from Drupal's media library, shown on its own: the "About
     Dashi" page places one through a view. The request for the media asks for
     its file too. -->
<template>
  <img
    v-if="src"
    :src="src"
    :alt="meta.alt || ''"
    :width="meta.width"
    :height="meta.height"
    class="w-full rounded-3xl object-cover"
  />
</template>

<script>
import { DruxtEntityMixin } from 'druxt-entity'

export default {
  mixins: [DruxtEntityMixin],
  druxt: {
    query: { include: ['field_media_image'] },
  },
  computed: {
    file: ({ entity }) => (((entity || {}).relationships || {}).field_media_image || {}).data || {},
    meta: ({ file }) => file.meta || {},
    src: ({ entity, file }) => {
      const included = ((entity || {}).included || []).find((o) => o.id === file.id)
      return (((included || {}).attributes || {}).uri || {}).url || ''
    },
  },
}
</script>
