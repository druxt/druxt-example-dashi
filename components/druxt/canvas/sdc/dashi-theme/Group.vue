<!-- Components kept together, in a column or a row. With a background it is
     a panel: the "About Dashi" page has plain groups, and Drupal's "not
     found" page has one on a card. -->
<template>
  <div class="flex w-full min-w-0" :class="[direction, gap, items, self, surface, corners, space]">
    <slot name="group_slot" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { GAP, ITEMS, PADDING, RADIUS, SELF, SURFACE } from '~/utils/dashi'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    background: { type: String, default: '' },
    flexAlign: { type: String, default: 'center' },
    flexDirection: { type: String, default: 'column' },
    flexGap: { type: String, default: 'md' },
    itemsAlign: { type: String, default: 'start' },
    padding: { type: String, default: '' },
    radius: { type: String, default: '' },
  },
  computed: {
    corners: ({ radius }) => RADIUS[radius] || '',
    direction: ({ flexDirection }) => (flexDirection === 'row' ? 'flex-row flex-wrap' : 'flex-col'),
    gap: ({ flexGap }) => GAP[flexGap] || GAP.md,
    items: ({ itemsAlign }) => ITEMS[itemsAlign] || ITEMS.start,
    self: ({ flexAlign }) => SELF[flexAlign] || SELF.center,
    space: ({ padding }) => PADDING[padding] || '',
    surface: ({ background }) => SURFACE[background] || '',
  },
}
</script>
