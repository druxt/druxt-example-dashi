<!--
  Dashi's heading, `sdc.dashi_theme.heading`: every heading an editor places
  on a Canvas page, at the level and the size they chose. With a link, the
  heading is the link.

  TRY IT
  Swap the last line inside the heading below, the - line for the + line:
    - <template v-else>{{ headingText }}</template>
    + <template v-else>Druxt: {{ headingText }}</template>
  and save. Every heading on the page changes, with no reload.

  HOW IT WORKS
  @druxt-contrib/canvas looks for a component named after the Canvas
  component's id. This file's path makes it DruxtCanvasSdcDashiThemeHeading,
  so it draws `sdc.dashi_theme.heading`. The values an editor gave the heading
  in Drupal arrive as props: heading_text is headingText.
-->
<template>
  <component :is="`h${level}`" class="w-full font-serif font-semibold tracking-tight" :class="[size, color, side]">
    <NuxtLink v-if="link" :to="url" class="hover:text-primary">{{ headingText }}</NuxtLink>
    <a v-else-if="elsewhere" :href="url" class="hover:text-primary">{{ headingText }}</a>
    <template v-else>{{ headingText }}</template>
  </component>
</template>

<script>
import { DruxtCanvasComponentMixin } from '@druxt-contrib/canvas'

import { ALIGN, HEADING_LEVEL_SIZE, HEADING_SIZE, TEXT_COLOR, internal, linkable } from '~/utils/dashi'

export default {
  mixins: [DruxtCanvasComponentMixin],
  props: {
    align: { type: String, default: 'left' },
    headingText: { type: String, default: '' },
    level: { type: Number, default: 2 },
    textColor: { type: String, default: 'default' },
    textSize: { type: String, default: 'default' },
    url: { type: String, default: '' },
  },
  computed: {
    color: ({ textColor }) => TEXT_COLOR[textColor] || '',
    elsewhere: ({ url }) => linkable(url),
    link: ({ url }) => internal(url),
    side: ({ align }) => ALIGN[align] || ALIGN.left,
    size: ({ level, textSize }) => HEADING_SIZE[textSize] || HEADING_LEVEL_SIZE[level],
  },
}
</script>
