<!-- The paragraph that opens a page, larger than the text after it. Its text
     is plain: an editor types it, with no formatting. -->
<template>
  <p class="font-serif text-xl leading-relaxed text-muted-foreground sm:text-2xl sm:leading-relaxed">{{ text }}</p>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    text: { type: String, default: '' },
  },
}
</script>
