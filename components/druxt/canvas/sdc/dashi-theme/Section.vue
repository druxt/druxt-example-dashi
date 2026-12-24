<!-- A band across the page. Its inputs set its background, the space above
     and below it, and the columns its content sits in. A view placed in the
     section reads `views_columns` for the columns of its own rows. -->
<template>
  <section :class="surface" :style="spacing">
    <div class="page-width">
      <div class="mx-auto flex flex-col gap-6 md:w-[var(--section-width)]" :style="{ '--section-width': width }">
        <slot name="header_slot" />
        <div class="grid gap-6" :class="[narrow, wide]">
          <slot name="main_slot" />
        </div>
        <slot name="footer_slot" />
      </div>
    </div>
  </section>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { MOBILE_COLUMNS, SECTION_COLUMNS, SURFACE, length } from '~/utils/dashi'

export default {
  mixins: [DruxtCanvasComponentMixin],
  // What a view inside the section asks for: components/druxt/view/ has the
  // wrappers that read it. This component itself, so a change reaches them.
  provide() {
    return { section: this }
  },
  props: {
    backgroundColor: { type: String, default: '' },
    columns: { type: String, default: '100' },
    marginBlockEnd: { type: String, default: '0' },
    marginBlockStart: { type: String, default: '0' },
    mobileColumns: { type: String, default: '1' },
    paddingBlockEnd: { type: String, default: '0' },
    paddingBlockStart: { type: String, default: '0' },
    viewsColumns: { type: String, default: '' },
    width: { type: String, default: '100%' },
  },
  computed: {
    narrow: ({ mobileColumns }) => MOBILE_COLUMNS[mobileColumns] || MOBILE_COLUMNS[1],
    spacing: ({ marginBlockEnd, marginBlockStart, paddingBlockEnd, paddingBlockStart }) => ({
      marginTop: length(marginBlockStart),
      marginBottom: length(marginBlockEnd),
      paddingTop: length(paddingBlockStart),
      paddingBottom: length(paddingBlockEnd),
    }),
    surface: ({ backgroundColor }) => SURFACE[backgroundColor] || '',
    wide: ({ columns }) => SECTION_COLUMNS[columns] || SECTION_COLUMNS[100],
  },
}
</script>
