<!-- A picture from Drupal's media library, shown on its own: the "About
     Dashi" page places one through a view. Druxt Field draws the image, with
     the size and the words Drupal has for it. -->
<template>
  <div class="[&_img]:w-full [&_img]:rounded-3xl [&_img]:object-cover">
    <slot name="field_media_image" />
  </div>
</template>

<script>
import { DruxtEntityMixin } from 'druxt-entity'

export default {
  mixins: [DruxtEntityMixin],
  inheritAttrs: false,
}
</script>
