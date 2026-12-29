import { getHead } from '@druxt-contrib/canvas'

// The page's title and meta tags, for a wrapper that is a page of its own, from
// the `metatag` field that Drupal's Metatag module adds. Druxt Router sets the
// canonical link.

export default {
  head() {
    if (!this.page) return {}
    const { meta, title } = getHead(((this.entity || {}).attributes || {}).metatag)
    return { meta, title }
  },

  computed: {
    // Whether the page is this node's own: the route Druxt Router resolved
    // names it.
    page: ({ $store, entity }) => {
      const { route } = $store.state.druxtRouter || {}
      return !!(entity || {}).id && ((route || {}).props || {}).uuid === entity.id
    },
  },
}
