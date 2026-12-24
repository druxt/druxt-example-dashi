<!-- A code component, "Druxt menu": one of Drupal's menus, by its name,
     drawn by Druxt's own menu component. -->
<template>
  <nav
    :aria-label="`${menu} menu`"
    class="[&_a]:font-medium [&_a]:text-primary [&_a]:underline [&_a]:underline-offset-2"
  >
    <DruxtMenu :name="menu" />
  </nav>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    menu: { type: String, default: 'main' },
  },
}
</script>
