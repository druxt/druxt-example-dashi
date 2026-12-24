// The page's title and meta tags, for a wrapper that is a page of its own.
// Drupal sends them with the node, in `metatag`.

export default {
  head() {
    if (!this.page) return {}
    const { metatag } = (this.entity || {}).attributes || {}
    const tags = (Array.isArray(metatag) ? metatag : []).filter(
      (item) => item && item.tag === 'meta' && item.attributes
    )
    const title = tags.find(({ attributes }) => attributes.name === 'title')
    return {
      ...(title ? { title: title.attributes.content } : {}),
      meta: tags
        .filter((item) => item !== title)
        .map(({ attributes }) => ({ hid: attributes.name || attributes.property, ...attributes })),
    }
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
