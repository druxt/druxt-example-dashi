<!-- Text an editor wrote in Canvas's editor. It arrives as HTML that Drupal
     has already filtered through Canvas's text format, which is what makes
     v-html safe here. -->
<template>
  <div class="rich-text w-full" :class="[size, color]" v-html="text" />
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { TEXT_COLOR, TEXT_SIZE } from '~/utils/dashi'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    text: { type: String, default: '' },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'normal' },
  },
  computed: {
    color: ({ textColor }) => TEXT_COLOR[textColor] || '',
    size: ({ textSize }) => TEXT_SIZE[textSize] || TEXT_SIZE.normal,
  },
}
</script>
