import { DruxtViewsViewMixin } from 'druxt-views'
import { VIEW_COLUMNS } from '~/utils/dashi'

// For a view's wrapper whose rows are a grid of cards. A view placed in a
// Canvas section takes its columns from the section's `views_columns` input,
// which the section's wrapper provides. Anywhere else it has three.
export default {
  mixins: [DruxtViewsViewMixin],
  inheritAttrs: false,
  inject: { section: { default: () => ({}) } },
  computed: {
    columns() {
      return VIEW_COLUMNS[this.section.viewsColumns] || VIEW_COLUMNS['33-33-33']
    },
  },
}
