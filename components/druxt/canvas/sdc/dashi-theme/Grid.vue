<!-- Columns: each component in the grid's slot takes one. The `columns` input
     names how many, and how wide each is. On a narrow screen the grid has
     `mobile_columns` of them. -->
<template>
  <div class="mx-auto grid w-full items-start gap-8 md:w-[var(--grid-width)]" :class="[narrow, wide]" :style="{ '--grid-width': width }">
    <slot name="main_slot" />
  </div>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { GRID_COLUMNS, MOBILE_COLUMNS } from '~/utils/dashi'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    columns: { type: String, default: '2 columns' },
    mobileColumns: { type: String, default: '1' },
    width: { type: String, default: '100%' },
  },
  computed: {
    narrow: ({ mobileColumns }) => MOBILE_COLUMNS[mobileColumns] || MOBILE_COLUMNS[1],
    wide: ({ columns }) => GRID_COLUMNS[columns] || GRID_COLUMNS['2 columns'],
  },
}
</script>
