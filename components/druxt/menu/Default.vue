<!-- Every menu DruxtMenu renders: the list its items sit in. DruxtMenu
     writes each item, and its link, into the slot. -->
<template>
  <ul v-if="items.length" class="flex flex-wrap gap-x-6 gap-y-2">
    <slot />
  </ul>
</template>

<script>
import { DruxtMenuMixin } from 'druxt-menu'

export default {
  mixins: [DruxtMenuMixin],
  inheritAttrs: false,
}
</script>
