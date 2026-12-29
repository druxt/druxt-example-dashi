<!-- The "About page image" view: one picture from the media library, which
     components/druxt/entity/media/Image.vue draws. -->
<template>
  <div>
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
